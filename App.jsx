
import FetchUsersOnMount from "./FetchUsersOnMount";
import RefreshUsers from "./RefreshUsers";
import ExpensiveCalculation from "./ExpensiveCalculation";
import FilterUsers from "./FilterUsers";
import FetchWithCleanup from "./FetchWithCleanup";

function App() {
  return (
    <div>
      <FetchUsersOnMount />
      <hr />

      <RefreshUsers />
      <hr />

      <ExpensiveCalculation />
      <hr />

      <FilterUsers />
      <hr />

      <FetchWithCleanup />
    </div>
  );
}

export default App;
