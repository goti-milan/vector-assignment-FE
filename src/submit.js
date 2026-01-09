// submit.js

export const SubmitButton = () => {
  return (
    <div className="flex justify-center">
      <button
        type="submit"
        className="
          relative inline-flex items-center justify-center
          px-6 py-2.5
          text-sm font-medium text-white
          rounded-xl
          bg-primary
          shadow-md shadow-primary/30
          transition-all duration-200 ease-out
          hover:shadow-lg hover:shadow-primary/40
          hover:-translate-y-0.5
          active:translate-y-0 active:shadow-sm
          focus:outline-none focus:ring-2 focus:ring-primary/40 focus:ring-offset-2
        "
      >
        Submit
      </button>
    </div>
  );
};
