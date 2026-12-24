import Layout from "@/components/Layout";

export default function PrivacyPage() {
  return (
    <Layout
      title="Privacy Policy | PageKey"
      description="How PageKey handles information from HexBox, its apps, and this website."
    >
      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-orange-400">
          PageKey
        </p>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-.05em] text-white md:text-7xl">
          Privacy policy
        </h1>
        <p className="mt-5 text-sm text-zinc-500">Effective December 24, 2026</p>
        <div className="mt-10 max-w-3xl space-y-6 text-lg leading-relaxed text-zinc-400">
          <p>
            HexBox and its companion iOS and Android apps do not send usage
            analytics or telemetry to PageKey. Data stored on your HexBox
            remains under your control.
          </p>
          <p>
            If you submit a website email form or send feedback from HexBox, we
            receive the information you provide. HexBox sends feedback through
            a PageKey API and may include the device ID shown in the feedback
            preview. We use submissions to respond to inquiries, provide
            support, and communicate with customers as appropriate, including
            updates when you sign up for them.
          </p>
          <p>
            Our website uses Umami analytics. Requests to our website, API, and
            update services may also be logged by their hosting providers and
            include information such as your IP address. HexBox contacts
            PageKey&apos;s update service to check for or download updates.
          </p>
          <p>
            We may update this policy as our products and services evolve. For
            privacy questions, email{" "}
            <a className="text-orange-300 hover:underline" href="mailto:support@pagekey.io">
              support@pagekey.io
            </a>
            .
          </p>
        </div>
      </section>
    </Layout>
  );
}
