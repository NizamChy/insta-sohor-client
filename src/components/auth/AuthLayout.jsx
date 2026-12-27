/* eslint-disable react/prop-types */
const AuthLayout = ({ title, children }) => (
  <div className="mx-auto grid max-w-4xl items-center gap-8 py-4 md:grid-cols-2 md:py-10">
    <img src="/images/Login.webp" alt="" className="hidden w-full rounded-xl md:block" />
    <div className="card-surface mx-auto w-full max-w-sm p-6">
      <h1 className="mb-4 text-center text-2xl font-bold">{title}</h1>
      {children}
    </div>
  </div>
);

export default AuthLayout;
