
import { Server } from "socket.io";

const state = {
  topics: ["Science","Movies","Music","Sports","Tech"],
  questions: {},
  openCard: null,
  showAnswer: false,
  buzzer: null,
  teams: []
};

const io = new Server(3001, { cors: { origin: "*" }});

io.on("connection", socket => {
  socket.emit("sync", state);

  socket.on("update", data => {
    Object.assign(state, data);
    io.emit("sync", state);
  });

  socket.on("registerTeam", teamName => {
    if (!state.teams.find(t => t.name === teamName)) {
      state.teams.push({ name: teamName, buzzed: false });
      io.emit("sync", state);
    }
  });

  socket.on("buzz", team => {
    if (!state.buzzer) {
      state.buzzer = team;
      state.teams = state.teams.map(t => ({ ...t, buzzed: t.name === team }));
      io.emit("sync", state);
    }
  });

  socket.on("resetBuzz", () => {
    state.buzzer = null;
    state.teams = state.teams.map(t => ({ ...t, buzzed: false }));
    io.emit("sync", state);
  });
});

console.log("Quiz server running on :3001");
