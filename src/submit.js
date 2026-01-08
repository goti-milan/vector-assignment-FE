// submit.js

export const SubmitButton = () => {
  return (
    <div className="flex justify-center align-middle">
      <button
        className="bg-primary text-white text-sm font-medium px-5 py-2 rounded-lg hover:opacity-90 transition"
        type="submit"
      >
        Submit
      </button>
    </div>
  );
};
