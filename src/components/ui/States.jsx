/* eslint-disable react/prop-types */
export const Spinner = ({ label = "Loading" }) => (
  <div className="flex justify-center py-16" role="status" aria-label={label}>
    <span className="loading loading-spinner loading-md text-info"></span>
  </div>
);

export const EmptyState = ({ title, children }) => (
  <div className="card-surface mx-auto my-8 max-w-md p-8 text-center">
    <p className="text-lg font-semibold">{title}</p>
    {children && <div className="mt-3 text-gray-500">{children}</div>}
  </div>
);
