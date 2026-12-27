import { Card } from "@/components/ui/card";

export const Newsletter = () => (
  <section className="my-10">
    <Card className="grid items-center gap-6 p-6 md:grid-cols-2">
      <img src="/images/newsletter.svg" alt="" className="mx-auto w-full max-w-sm" />
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold md:text-3xl">Newsletter</h2>
        {/* There is no mailing list yet, so no form that only pretends to subscribe. */}
        <p className="mt-2 text-muted-foreground">Email updates are coming soon.</p>
      </div>
    </Card>
  </section>
);
