import React from "react";
/**
 * Step 1:
 * Define an interface that describes the shape of the props.
 * This enforces that `name` MUST be a string.
 */
interface GreetingProps {
  name: string;
}

/**
 * Step 2:
 * Type the functional component using React.FC
 * and pass the props interface as a generic.
 */
const Greeting = ({ name }: GreetingProps) => {
  return <div> Hello, {name}!</div>;
};
export default Greeting;
