import React, { Component } from "react";

/**
 * Step1 :
 * Define an interface for State.
 * This guarantees `count` is always a number.
 */
interface CounterState {
  count: number;
}

/**
 * Step 2:
 * Extend React.Component and provide
 */
class Counter extends Component<CounterState> {
  /**
   * Step 3:
   * Initialize state with full type safety.
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * Step 4:
   * Arrow function preserves `this` binding automatically.
   * TypeScript infers return type (void) here.
   */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
