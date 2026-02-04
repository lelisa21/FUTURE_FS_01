import { useEffect, useState } from 'react'
import WorkoutDetails from '../components/WorkoutDetails';
import WorkoutForm from '../components/WorkoutForm';
import { useWorkoutsContext } from '../hooks/useWorkouts';

const Home = () => {
const {workouts , dispatch} = useWorkoutsContext();
    useEffect(() => {
      const fetchWorkout = async () => {
       const response = await fetch("/api/workouts/");
          if(!response.ok){
            throw Error("Something Error occurred on fetching data");  
          }

          const data = await response.json();
         if(response.ok)
            dispatch({type:"SET_WORKOUTS" , payload:data})
      }
      fetchWorkout();
    } , [dispatch])
  return (
    <div className='home'>
      <div className="workouts">
        {workouts && workouts.map(w => (
           <WorkoutDetails workout={w} key={w.title}/>
        ))}
      </div>
      <WorkoutForm />
    </div>
  )
}

export default Home
