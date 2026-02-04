import { useWorkoutsContext } from "../hooks/useWorkouts";
// date fns
import formatDistanceToNow from 'date-fns/formatDistanceToNow'

const WorkoutDetails = ({ workout }) => {
  const { dispatch } = useWorkoutsContext();
  const handleClick = async () => {
    const response = await fetch("/api/workouts/" + workout._id, {
      method: "DELETE",
    });
    const data = await response.json();
    if (response.ok) {
      dispatch({ type: "DELETE_WORKOUT", payload: data });
    }
  };
  return (
    <div className="w-details">
      <h4>
        <strong>Title :</strong> {workout.title}
      </h4>
      <p>
        <strong>Load (kg) : </strong> {workout.load}
      </p>
      <p>
        <strong>Reps : </strong> {workout.reps}
      </p>
      <p>{formatDistanceToNow(new Date(workout.createdAt),{addSuffix:true})}</p>
      <button className="material-symbols-outlined" onClick={handleClick}>
        delete
      </button>
    </div>
  );
};

export default WorkoutDetails;
