import { useState } from "react";
import { useWorkoutsContext } from "../hooks/useWorkouts";

const WorkoutForm = () => {
const {dispatch} = useWorkoutsContext()
  const [title, setTitle] = useState("");
  const [load, setLoad] = useState("");
  const [reps, setReps] = useState("");
  const [error, setError] = useState(null);
  const [emptyFields , setEmptyFields] = useState([]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const workouts = { title, reps, load };
    const response = await fetch("/api/workouts/", {
      method: "POST",
      body: JSON.stringify(workouts),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error);
      setEmptyFields(data.emptyFields)
    }
    if (response.ok) {
      setTitle("");
      setReps("");
      setLoad("");
      setError(null);
      setEmptyFields([])
      console.log("New Workouts added!");
      dispatch({type:"CREATE_WORKOUTS" , payload:data})
    }
  };
  return (
    <form className="action" onSubmit={handleSubmit}>
      <h3>Add new Workout</h3>
      <label htmlFor="">Exercise Title : </label>
      <input
        type="text"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
        className={emptyFields.includes("title") ? "error" : ""}
      />
      <label htmlFor="">Load(kg) : </label>
      <input
        type="text"
        onChange={(e) => setLoad(e.target.value)}
        value={load}
        className={emptyFields.includes("load") ? "error" : ""}
      />
      <label htmlFor="">Reps: </label>
      <input
        type="text"
        onChange={(e) => setReps(e.target.value)}
        value={reps}
        className={emptyFields.includes("reps") ? "error" : ""}
      />
      <button type="submit">Add Workout</button>
      {error && <div className="error">{error}</div> }
    </form>
  );
};
export default WorkoutForm;
