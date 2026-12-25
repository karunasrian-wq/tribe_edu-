import { useEffect, useState } from "react";
import api from "../services/api";

export default function useCourses() {
  const [state, setState] = useState({ courses: [], loading: true, failed: false });

  useEffect(() => {
    let active = true;
    api.get("/courses")
      .then(({ data }) => active && setState({ courses: data, loading: false, failed: false }))
      .catch(() => active && setState({ courses: [], loading: false, failed: true }));
    return () => { active = false; };
  }, []);

  return state;
}
