import { PageTransition } from "@/components/PageTransition";
import { BetaSignupPage } from "@/components/BetaSignupPage";

export default function AndroidBeta() {
  return (
    <PageTransition className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20">
      <BetaSignupPage
        config={{
          platformName: "Android",
          title: "Join Android Beta Testing",
          subtitle:
            "Enter your details and we'll instantly open the Google Group join page for Android closed beta access.",
          emailLabel: "Google Play Store Email",
          emailPlaceholder: "yourname@gmail.com",
          hint: "Use the same email linked with your Google Play account.",
          privacyText:
            "We only use this email for beta onboarding and product updates related to testing. We do not share your data with third parties.",
          successHeader: "You're Registered! 🎉",
          successSubtitle:
            "Your details were submitted successfully. Complete the Google Group join step, then install the app from Play Store.",
          steps: [
            {
              title: "✅ Registration Received",
              description:
                "We've saved your details and opened the Google Group join page in a new tab.",
            },
            {
              title: "👥 Join the Google Group",
              description:
                "On the opened page, click Join group using the same Google account linked to your Play Store.",
              linkText: "Join Android Testers Group →",
              linkHref:
                "https://groups.google.com/g/android-closed-beta-testers/about",
            },
            {
              title: "⏳ Wait for Access Sync",
              description:
                "After joining the group, Play Store beta access usually activates within a few minutes (sometimes longer).",
            },
            {
              title: "📥 Download from Play Store",
              description: "Then download or update MediPackages from the",
              linkText: "Google Play Store →",
              linkHref:
                "https://play.google.com/store/apps/details?id=in.medi.packages",
            },
            {
              title: "🔑 Sign In & Explore",
              description:
                "Open the app and sign in. Start searching for medical packages powered by AI. Your feedback helps us improve!",
            },
          ],
          primaryActionLabel: "Open Play Store",
          primaryActionHref:
            "https://play.google.com/store/apps/details?id=in.medi.packages",
          autoJoinHref:
            "https://groups.google.com/g/android-closed-beta-testers/about",
          infoBlock: {
            title: "Having trouble?",
            lines: [
              "If the group page did not open automatically, use the Join Android Testers Group link above.",
              "Make sure you join with the same Google account linked to your Google Play Store.",
            ],
          },
        }}
      />
    </PageTransition>
  );
}
