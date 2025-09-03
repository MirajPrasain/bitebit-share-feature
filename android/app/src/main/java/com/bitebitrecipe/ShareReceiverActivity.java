package com.anonymous.bitebitrecipe;

import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;

public class ShareReceiverActivity extends Activity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Intent intent = getIntent();
        String sharedText = null;

        if (Intent.ACTION_SEND.equals(intent.getAction())
                && "text/plain".equals(intent.getType())) {
            sharedText = intent.getStringExtra(Intent.EXTRA_TEXT);
        }

        // Forward to main app
        Intent launchIntent = new Intent(this, MainActivity.class);
        launchIntent.putExtra("sharedText", sharedText);
        launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(launchIntent);

        finish();
    }
}
