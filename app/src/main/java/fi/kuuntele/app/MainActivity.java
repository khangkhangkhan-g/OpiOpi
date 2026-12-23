package fi.kuuntele.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONArray;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Locale;

/**
 * Shows the Kuuntele web page from assets and gives it two Android services
 * that Android WebView lacks:
 *   window.AndroidTTS  Finnish text-to-speech
 *   window.AndroidSTT  Finnish speech recognition (for Speak mode)
 */
public class MainActivity extends Activity implements TextToSpeech.OnInitListener {

    private static final int MIC_REQUEST = 7;

    private WebView web;
    private TextToSpeech tts;
    private SpeechRecognizer recognizer;
    private volatile boolean ready = false;
    private volatile boolean finnish = false;
    private boolean pendingListen = false;
    private boolean pageReady = false;
    private String pendingReview = null;

    // a tap on the reminder opens the review of the word it showed
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        pendingReview = intent.getStringExtra("review");
        deliverReview();
    }

    private void deliverReview() {
        if (!pageReady || pendingReview == null) return;
        js("window.__openReview && window.__openReview(" + org.json.JSONObject.quote(pendingReview) + ")");
        pendingReview = null;
    }

    // coming back from the voice settings: check again for a Finnish voice
    @Override
    protected void onResume() {
        super.onResume();
        if (ready && tts != null) {
            int r = tts.setLanguage(new Locale("fi", "FI"));
            finnish = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            js("window.__ttsReady && window.__ttsReady(" + finnish + ")");
        }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        // match the page background so no white flash shows before the page draws
        boolean night = (getResources().getConfiguration().uiMode & android.content.res.Configuration.UI_MODE_NIGHT_MASK) == android.content.res.Configuration.UI_MODE_NIGHT_YES;
        web.setBackgroundColor(night ? 0xFF0C1220 : 0xFFFFFFFF);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);

        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView v, String url) { pageReady = true; deliverReview(); }
        });
        pendingReview = getIntent() == null ? null : getIntent().getStringExtra("review");
        web.addJavascriptInterface(new TtsBridge(), "AndroidTTS");
        web.addJavascriptInterface(new SttBridge(), "AndroidSTT");
        web.addJavascriptInterface(new RemindBridge(), "AndroidRemind");
        web.addJavascriptInterface(new BackupBridge(), "AndroidBackup");
        web.addJavascriptInterface(new MailBridge(), "AndroidMail");

        tts = new TextToSpeech(this, this);
        web.loadUrl("file:///android_asset/index.html");
    }

    // ---------- text-to-speech ----------

    @Override
    public void onInit(int status) {
        if (status != TextToSpeech.SUCCESS) {
            js("window.__ttsReady && window.__ttsReady(false)");
            return;
        }
        int r = tts.setLanguage(new Locale("fi", "FI"));
        finnish = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override public void onStart(String id) { js("window.__ttsStart && window.__ttsStart()"); }
            @Override public void onDone(String id) { js("window.__ttsEnd && window.__ttsEnd()"); }
            @Override public void onError(String id) { js("window.__ttsEnd && window.__ttsEnd()"); }
        });
        ready = true;
        js("window.__ttsReady && window.__ttsReady(" + finnish + ")");
    }

    private class TtsBridge {
        @JavascriptInterface public boolean isReady() { return ready; }
        @JavascriptInterface public boolean hasFinnish() { return finnish; }

        @JavascriptInterface
        public void speak(String text, float rate) {
            if (!ready || text == null) return;
            tts.setSpeechRate(rate);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "u" + System.nanoTime());
        }

        @JavascriptInterface
        public void stop() { if (ready) tts.stop(); }

        // open the system page where the Finnish voice can be downloaded
        @JavascriptInterface
        public void installVoice() {
            runOnUiThread(() -> {
                try {
                    Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
                    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(i);
                } catch (Exception e) {
                    try {
                        Intent i = new Intent("com.android.settings.TTS_SETTINGS");
                        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(i);
                    } catch (Exception ignored) { }
                }
            });
        }
    }

    // ---------- speech recognition ----------

    private class SttBridge {
        @JavascriptInterface
        public boolean isAvailable() { return SpeechRecognizer.isRecognitionAvailable(MainActivity.this); }

        @JavascriptInterface
        public void listen() { runOnUiThread(MainActivity.this::startListening); }
    }

    private void startListening() {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            pendingListen = true;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIC_REQUEST);
            return;
        }
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            js("window.__sttError && window.__sttError('unavailable')");
            return;
        }
        if (ready) tts.stop();
        if (recognizer == null) {
            recognizer = SpeechRecognizer.createSpeechRecognizer(this);
            recognizer.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle b) { js("window.__sttStart && window.__sttStart()"); }
                @Override public void onBeginningOfSpeech() {}
                @Override public void onRmsChanged(float v) {}
                @Override public void onBufferReceived(byte[] bytes) {}
                @Override public void onEndOfSpeech() {}
                @Override public void onPartialResults(Bundle b) {}
                @Override public void onEvent(int t, Bundle b) {}

                @Override
                public void onError(int error) {
                    js("window.__sttError && window.__sttError('" + error + "')");
                }

                @Override
                public void onResults(Bundle b) {
                    ArrayList<String> list = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    String json = new JSONArray(list == null ? new ArrayList<String>() : list).toString();
                    js("window.__sttResult && window.__sttResult(" + json + ")");
                }
            });
        }
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "fi-FI");
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
        recognizer.startListening(i);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        if (code != MIC_REQUEST) return;
        boolean granted = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
        if (granted && pendingListen) startListening();
        else if (!granted) js("window.__sttError && window.__sttError('permission')");
        pendingListen = false;
    }

    // ---------- daily reminder ----------

    private static final int NOTIFY_REQUEST = 8;

    private class RemindBridge {
        @JavascriptInterface
        public void set(int hour, int minute, String text) {
            if (android.os.Build.VERSION.SDK_INT >= 33
                    && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
                runOnUiThread(() -> requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, NOTIFY_REQUEST));
            }
            ReminderReceiver.save(MainActivity.this, true, hour, minute, text);
            ReminderReceiver.schedule(MainActivity.this);
        }

        // the text of the next reminder and the review it opens
        @JavascriptInterface
        public void word(String text, String key) {
            ReminderReceiver.saveWord(MainActivity.this, text, key);
        }

        @JavascriptInterface
        public void cancel() {
            ReminderReceiver.save(MainActivity.this, false, 0, 0, null);
            ReminderReceiver.schedule(MainActivity.this);
        }
    }

    // ---------- backup: save progress to a file the user picks, or read one back ----------

    private static final int SAVE_REQUEST = 41, OPEN_REQUEST = 42;
    private String pendingBackup = null;

    // progress report: opens the mail app with the subject and text filled in
    private class MailBridge {
        @JavascriptInterface
        public void send(String subject, String body) {
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:?subject=" + Uri.encode(subject) + "&body=" + Uri.encode(body)));
                i.putExtra(Intent.EXTRA_SUBJECT, subject);
                i.putExtra(Intent.EXTRA_TEXT, body);
                try { startActivity(i); } catch (Exception e) {
                    Intent s = new Intent(Intent.ACTION_SEND);
                    s.setType("text/plain");
                    s.putExtra(Intent.EXTRA_SUBJECT, subject);
                    s.putExtra(Intent.EXTRA_TEXT, body);
                    try { startActivity(Intent.createChooser(s, subject)); } catch (Exception e2) { }
                }
            });
        }
    }

    private class BackupBridge {
        @JavascriptInterface
        public void save(String name, String json) {
            pendingBackup = json;
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("application/json");
                i.putExtra(Intent.EXTRA_TITLE, name);
                try { startActivityForResult(i, SAVE_REQUEST); } catch (Exception e) { js("window.__backupHook && window.__backupHook('error', '')"); }
            });
        }

        @JavascriptInterface
        public void open() {
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                try { startActivityForResult(i, OPEN_REQUEST); } catch (Exception e) { js("window.__backupHook && window.__backupHook('error', '')"); }
            });
        }
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request != SAVE_REQUEST && request != OPEN_REQUEST) return;
        Uri uri = data == null ? null : data.getData();
        if (result != RESULT_OK || uri == null) { js("window.__backupHook && window.__backupHook('cancel', '')"); return; }
        try {
            if (request == SAVE_REQUEST) {
                try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                    out.write((pendingBackup == null ? "" : pendingBackup).getBytes(StandardCharsets.UTF_8));
                }
                pendingBackup = null;
                js("window.__backupHook && window.__backupHook('saved', '')");
            } else {
                ByteArrayOutputStream buf = new ByteArrayOutputStream();
                try (InputStream in = getContentResolver().openInputStream(uri)) {
                    byte[] b = new byte[8192]; int n;
                    while (in != null && (n = in.read(b)) > 0) { buf.write(b, 0, n); if (buf.size() > 5_000_000) break; }
                }
                String text = new String(buf.toByteArray(), StandardCharsets.UTF_8);
                js("window.__backupHook && window.__backupHook('open', " + org.json.JSONObject.quote(text) + ")");
            }
        } catch (Exception e) {
            js("window.__backupHook && window.__backupHook('error', '')");
        }
    }

    // ---------- back button: let the page close its own screens first ----------

    @Override
    public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("window.__back ? window.__back() : false", value -> {
            if (!"true".equals(value)) finish();
        });
    }

    // ---------- shared ----------

    private void js(final String code) {
        if (web != null) web.post(() -> web.evaluateJavascript(code, null));
    }

    @Override
    protected void onDestroy() {
        if (recognizer != null) recognizer.destroy();
        if (tts != null) tts.shutdown();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
