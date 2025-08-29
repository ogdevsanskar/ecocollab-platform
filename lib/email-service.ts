// Email Service for Community Notifications
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:10000";

class EmailService {
  static async sendAlert(
    to: string,
    subject: string,
    htmlContent: string,
    priority: string = "normal"
  ) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/email/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to,
          subject,
          html: htmlContent,
          priority,
          type: "community_notification",
        }),
      });

      if (!response.ok) {
        throw new Error(`Email API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Email service error:", error);
      throw error;
    }
  }

  static async sendCommunityDigest(userEmail: string, posts: any[]) {
    const digestHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #328CC1;">Weekly Community Digest</h2>
        <p>Here are the top environmental updates from this week:</p>
        
        ${posts.map(post => `
          <div style="border: 1px solid #328CC1; border-radius: 8px; padding: 16px; margin: 16px 0;">
            <h3 style="color: #145214;">${post.author}</h3>
            <p>${post.content.substring(0, 150)}...</p>
            <div style="color: #666; font-size: 12px;">
              ${post.likes} likes • ${post.comments} comments • ${post.timestamp}
            </div>
          </div>
        `).join('')}
        
        <div style="text-align: center; margin-top: 32px;">
          <a href="${window.location.origin}/community" 
             style="background: #328CC1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
            Visit Community Hub
          </a>
        </div>
      </div>
    `;

    return this.sendAlert(
      userEmail,
      "Your Weekly Environmental Community Digest",
      digestHtml,
      "low"
    );
  }

  static async sendPostEngagementAlert(userEmail: string, postAuthor: string, actionType: string) {
    const actionText = actionType === "like" ? "liked" : "commented on";
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #328CC1;">Community Engagement Update</h2>
        <p>Great news! Someone ${actionText} your environmental impact post.</p>
        
        <div style="background: #f0f9ff; padding: 16px; border-radius: 8px; margin: 16px 0;">
          <p><strong>Post Author:</strong> ${postAuthor}</p>
          <p><strong>Action:</strong> ${actionText.charAt(0).toUpperCase() + actionText.slice(1)} your post</p>
          <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        </div>
        
        <p>Your environmental contributions are inspiring others in the community. Keep up the great work!</p>
        
        <div style="text-align: center; margin-top: 24px;">
          <a href="${window.location.origin}/community" 
             style="background: #145214; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
            View Your Post
          </a>
        </div>
      </div>
    `;

    return this.sendAlert(
      userEmail,
      `Community Engagement: Your post was ${actionText}`,
      html,
      "low"
    );
  }

  static async sendEnvironmentalAlert(userEmail: string, alertType: string, location: string, severity: string) {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ff6b35;">Environmental Alert in Your Area</h2>
        
        <div style="background: #fff3f0; border: 2px solid #ff6b35; padding: 16px; border-radius: 8px; margin: 16px 0;">
          <h3 style="color: #ff6b35; margin: 0 0 12px 0;">⚠️ ${alertType}</h3>
          <p><strong>Location:</strong> ${location}</p>
          <p><strong>Severity:</strong> ${severity}</p>
          <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        </div>
        
        <div style="margin: 24px 0;">
          <h4 style="color: #145214;">Recommended Actions:</h4>
          <ul style="color: #333;">
            <li>Check local environmental monitoring systems</li>
            <li>Report additional observations through the platform</li>
            <li>Share updates with your community</li>
            <li>Consider participating in local response efforts</li>
          </ul>
        </div>
        
        <div style="text-align: center; margin-top: 24px;">
          <a href="${window.location.origin}/dashboard" 
             style="background: #328CC1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin-right: 12px;">
            View Dashboard
          </a>
          <a href="${window.location.origin}/community" 
             style="background: #145214; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
            Share Update
          </a>
        </div>
      </div>
    `;

    return this.sendAlert(
      userEmail,
      `Environmental Alert: ${alertType} in ${location}`,
      html,
      severity === "high" ? "high" : "normal"
    );
  }
}

export { EmailService };
