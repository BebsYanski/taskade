import Greet from "./components/basic_props/Greet";
import Person from "./components/basic_props/Person";
import PersonList from "./components/basic_props/PersonList";

type personName = {
  first: string;
  last: string;
};

function App() {
  const personName: personName = {
    first: "Bruce",
    last: "Wayne",
  };

  const nameList: personName[] = [
    { first: "Bruce", last: "Wayne" },
    { first: "Clark", last: "Kent" },
    { first: "Princess", last: "Diana" },
  ];

  return (
    <>
      <main>
        <Greet name="Yannick" messageCount={20} isLoggedIn={true} />
        <Person name={personName} />
        <PersonList names={nameList} />
      </main>
    </>
  );
}

export default App;
