const Newsletter = () => (
  <section className="card-surface my-10 grid items-center gap-6 p-6 md:grid-cols-2">
    <img src="/images/newsletter.svg" alt="" className="mx-auto w-full max-w-sm" />
    <div className="text-center md:text-left">
      <h2 className="text-2xl font-bold md:text-3xl">Newsletter</h2>
      {/* There is no mailing list yet, so no form that only pretends to subscribe. */}
      <p className="mt-2 text-gray-600">Email updates are coming soon.</p>
    </div>
  </section>
);

export default Newsletter;
