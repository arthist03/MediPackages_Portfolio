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
            "Register your Google Play email to join our beta channel and access the newest MediPackages features first.",
          emailLabel: "Google Play Store Email",
          emailPlaceholder: "yourname@gmail.com",
          hint: "Use the same email linked with your Google Play account.",
          privacyText:
            "We only use this email for beta onboarding and product updates related to testing. We do not share your data with third parties.",
          successHeader: "You're Registered! 🎉",
          successSubtitle:
            "Your Play Store email has been submitted to Medipackages Team. Follow the steps below to get the app.",
          steps: [
            {
              title: "✅ Registration Received",
              description:
                "We've recorded your email. The Medipackages Team will add you to the Google Play closed testing group.",
            },
            {
              title: "⏳ Wait for Invitation",
              description:
                "You'll receive a beta testing invitation email from Google Play within 24-48 hours. Check your inbox (and spam folder).",
            },
            {
              title: "📧 Accept the Invitation",
              description:
                'Open the invitation email and click "Accept Invite" or "Become a Tester" to join the beta program.',
            },
            {
              title: "📥 Download from Play Store",
              description:
                "Once you've accepted the invite, download MediPackages from the",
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
          infoBlock: {
            title: "Having trouble?",
            lines: [
              "If you don't receive the invitation within 48 hours, please contact us at medipackages.app/contact.",
              "Make sure you registered with the correct email linked to your Google Play account.",
            ],
          },
        }}
      />
    </PageTransition>
  );
}
