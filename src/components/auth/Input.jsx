/* eslint-disable react/prop-types */
const Input = ({ label, hint, ...props }) => (
  <label className="form-control">
    <span className="mb-1 text-sm font-semibold">{label}</span>
    <input {...props} className="input input-bordered w-full" />
    {hint && <span className="mt-1 text-xs text-gray-500">{hint}</span>}
  </label>
);

export default Input;
