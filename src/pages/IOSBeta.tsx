import { PageTransition } from "@/components/PageTransition";
import SEO from "@/lib/SEO";
import { BetaSignupPage } from "@/components/BetaSignupPage";

export default function IOSBeta() {
  return (
    <>
      <SEO
        title="iOS Beta — MediPackages"
        description="Join the MediPackages TestFlight iOS beta to test PMJAY & MAA Yojana package search and validation features on iPhone."
        keywords="MediPackages iOS beta, TestFlight, PMJAY app, Maa Yojana app"
      />
      <PageTransition className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20">
        <BetaSignupPage
          config={{
            platformName: "iOS",
            title: "Join iOS Beta via TestFlight",
            subtitle:
              "Add your Apple ID email and we will send your TestFlight invitation for MediPackages beta.",
            emailLabel: "Apple ID Email",
            emailPlaceholder: "yourname@icloud.com",
            hint: "Use the same Apple ID email available on your iPhone/iPad.",
            privacyText:
              "This email is only used to send your TestFlight invitation and beta communication. We never sell or share your details.",
            successHeader: "You're Registered! 🎉",
            successSubtitle:
              "Your Apple ID email has been submitted to Medipackages Team. Follow the steps below to get the app on your iPhone or iPad.",
            steps: [
              {
                title: "✅ Registration Received",
                description:
                  "We've recorded your Apple ID email. The Medipackages Team will send you a TestFlight invitation.",
              },
              {
                title: "📲 Download TestFlight",
                description:
                  "If you don't already have it, download the TestFlight app from the App Store. It's Apple's official app for testing beta apps.",
                linkText: "Download TestFlight →",
                linkHref: "https://apps.apple.com/app/testflight/id899247664",
              },
              {
                title: "⏳ Wait for Invitation Email",
                description:
                  "You'll receive an email invitation from TestFlight within 24-48 hours. Check your inbox and spam/junk folder.",
              },
              {
                title: "📧 Accept the Invitation",
                description:
                  'Open the invitation email on your iPhone/iPad and tap "View in TestFlight". This will open the TestFlight app with MediPackages ready to install.',
              },
              {
                title: "📥 Install MediPackages",
                description:
                  'In TestFlight, tap "Install" to download MediPackages. The app will appear on your home screen just like any regular app.',
              },
              {
                title: "🔄 Automatic Updates",
                description:
                  "TestFlight will automatically notify you when a new version is available. You can update directly from the TestFlight app. Beta builds expire after 90 days.",
              },
            ],
            primaryActionLabel: "Download TestFlight",
            primaryActionHref:
              "https://apps.apple.com/app/testflight/id899247664",
            infoBlock: {
              title: "Important Notes:",
              lines: [
                "• You must open the TestFlight invitation on your iPhone or iPad (not on a computer).",
                "• TestFlight requires iOS 13.0 or later.",
                "• If you don't receive the invitation within 48 hours, contact us at medipackages.app/contact.",
              ],
            },
          }}
        />
      </PageTransition>
    </>
  );
}
