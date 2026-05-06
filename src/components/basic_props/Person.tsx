import React from "react";

type personName = {
  first: string;
  last: string;
};
type Props = {
  name: personName;
};

const Person = (props: Props) => {
  return (
    <div>
      <p>
        <b>First Name: </b>
        {props.name.first}
      </p>
      <p>
        <b>Last Name: </b>
        {props.name.last}
      </p>
    </div>
  );
};

export default Person;
