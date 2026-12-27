import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  const notFound = error?.status === 404 || error?.status === 400;

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
      {notFound && <img className="h-56 w-56" src="https://i.ibb.co/2qrD73T/image.png" alt="" />}
      <h4 className="text-red-400 text-2xl md:text-4xl text-center p-8">
        {notFound ? "Oops! Page not found." : "We could not load this page. Please try again in a moment."}
      </h4>
      <div className="flex gap-3">
        {!notFound && (
          <button className="btn btn-info" onClick={() => window.location.reload()}>
            Try again
          </button>
        )}
        <Link to="/" className="btn btn-error">Go Home</Link>
      </div>
    </div>
  );
};

export default ErrorPage;
