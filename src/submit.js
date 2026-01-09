// submit.js
import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nodes,
          edges,
        }),
      });

      const data = await response.json();

      if (!!data.success) {
        const { num_nodes, num_edges, is_dag } = data?.data;

        alert(
          `Pipeline Analysis Result:\n\n` +
          `• Number of Nodes: ${num_nodes}\n` +
          `• Number of Edges: ${num_edges}\n` +
          `• Is DAG: ${is_dag ? "Yes ✅" : "No ❌"}`
        );

      }

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex justify-center">
      <button
        onClick={handleSubmit}
        // type="submit"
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
