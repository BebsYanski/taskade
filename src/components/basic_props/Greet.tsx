import React from "react";

type Props = {
  name: string;
  age?: number | string;
  messageCount: number;
  isLoggedIn: boolean;
};

export default function Greet(props: Props) {
  return (
    <div>
      {props.isLoggedIn ? (
        <p>
          Greetings to {props.name} - {props.age || 20}yrs old -{" "}
          {props.messageCount} unread messages
        </p>
      ) : (
        <p>Please Log in to view Profile</p>
      )}
    </div>
  );
}
