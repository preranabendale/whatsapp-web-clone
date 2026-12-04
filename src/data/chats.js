
const chats = [
  {
    id: 1,
    name: "Rahul Sharma",
    message: "Hello! How are you?",
    time: "10:30 AM",
    avatar: "https://i.pravatar.cc/150?img=12",
    messages: [
      {
        id: 1,
        text: "Hi Prerana!",
        sender: "other",
        time: "10:25 AM",
      },
      {
        id: 2,
        text: "Hello! How are you?",
        sender: "me",
        time: "10:30 AM",
      },
    ],
  },
  {
    id: 2,
    name: "Priya Patil",
    message: "See you tomorrow!",
    time: "09:45 AM",
    avatar: "https://i.pravatar.cc/150?img=47",
    messages: [],
  },
  {
    id: 3,
    name: "Amit Kumar",
    message: "Thank you!",
    time: "Yesterday",
    avatar: "https://i.pravatar.cc/150?img=13",
    messages: [],
  },
];

export default chats;
