import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { title, content } = await req.json();

    // 1. Database-e save korar logic eikhane hobe (Optional)
    // console.log("Saving to DB:", title);

    // 2. Facebook-e post korar logic
    const fbPageId = process.env.FB_PAGE_ID;
    const fbAccessToken = process.env.FB_PAGE_ACCESS_TOKEN;

    // Facebook Graph API URL (Eikhane message hishebe title ar content jabe)
    const fbUrl = `https://graph.facebook.com/${fbPageId}/feed`;

    const fbResponse = await fetch(fbUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `${title}\n\n${content}`, // Facebook-e post-er caption
        access_token: fbAccessToken,
      }),
    });

    const fbData = await fbResponse.json();

    if (!fbResponse.ok) {
      throw new Error(fbData.error?.message || "Facebook post failed");
    }

    return NextResponse.json({ 
      success: true, 
      message: "Posted to Website and Facebook!" 
    });

  } catch (error: any) {
    console.error("Error:", error.message);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}