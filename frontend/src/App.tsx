import { useEffect } from "react";
import { AppRouter } from "./routes/AppRouter";
import { useAppDispatch, useAppSelector } from "./state/hooks";
import { fetchHighlights } from "./state/universitiesSlice";
import { fetchMe } from "./state/authSlice";

function App() {
  const dispatch = useAppDispatch();
  const { accessToken } = useAppSelector((s) => s.auth);

  useEffect(() => {
    dispatch(fetchHighlights());
    if (accessToken) {
      dispatch(fetchMe());
    }
  }, []);

  return <AppRouter />;
}

export default App;
