let history = [];
let nextId = 1;

const historyService = {
  saveHistory: (item) => {
    const newItem = {
      id: nextId++,
      ...item,
      date: new Date().toISOString(),
    };
    history.push(newItem);
    return newItem;
  },
  getHistory: () => history,
  deleteHistoryItem: (id) => {
    history = history.filter((item) => item.id !== id);
  },
  deleteAllHistory: () => {
    history = [];
    nextId = 1;
  },
};

export default historyService;
