import { initState } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(/\s+/);
}

export function startRepl() {
  const state = initState();

  state.rl.prompt();

  state.rl.on("line", async (line) => {
    const words = cleanInput(line);

    if (words.length === 0 || words[0] === "") {
      state.rl.prompt();
      return;
    }

    const command = state.commands[words[0]];
    if (command) {
      try {
        await command.callback(state, ...words.slice(1));
      } catch (err) {
        console.error(err);
      }
    } else {
      console.log("Unknown command");
    }

    state.rl.prompt();
  });
}
