import { Topic } from './types';

// Example Code Strings
const COUNTER_EXAMPLE = `import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 text-center">
      <h2 className="text-2xl font-bold mb-4">
        Count: <span className="text-brand-600">{count}</span>
      </h2>
      <div className="space-x-2">
        <button 
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200"
        >
          Decrease
        </button>
        <button 
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
        >
          Reset
        </button>
        <button 
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-100 text-green-700 rounded hover:bg-green-200"
        >
          Increase
        </button>
      </div>
    </div>
  );
}

export default Counter;`;

const USE_EFFECT_TITLE_EXAMPLE = `import React, { useState, useEffect } from "react";

function TitleUpdater() {
  const [count, setCount] = useState(0);

  // This effect runs every time 'count' changes
  useEffect(() => {
    // Look at the browser tab title!
    document.title = \`Count is \${count}\`;
    
    // Cleanup function (optional)
    return () => {
      document.title = "Classory React FDP";
    };
  }, [count]);

  return (
    <div className="space-y-4">
      <p className="text-lg">
        Keep an eye on the browser tab title above 👆
      </p>
      <button 
        onClick={() => setCount(count + 1)}
        className="px-6 py-2 bg-brand-600 text-white rounded shadow hover:bg-brand-700"
      >
        Increment Title ({count})
      </button>
    </div>
  );
}

export default TitleUpdater;`;

const LIST_RENDERING_EXAMPLE = `import React from "react";

const DEPARTMENTS = [
  { id: 1, name: "Computer Science", color: "bg-blue-100 text-blue-800" },
  { id: 2, name: "Electrical", color: "bg-yellow-100 text-yellow-800" },
  { id: 3, name: "Mechanical", color: "bg-slate-100 text-slate-800" },
  { id: 4, name: "Civil", color: "bg-orange-100 text-orange-800" },
];

function DeptList() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {DEPARTMENTS.map((dept) => (
        <div 
          key={dept.id} 
          className={\`p-4 rounded-lg border \${dept.color}\`}
        >
          <span className="font-bold">#{dept.id}</span>
          <h3 className="text-lg font-medium">{dept.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default DeptList;`;

const CHAT_EXAMPLE = `import React, { useState, useRef, useEffect } from "react";

function ChatApp() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to the FDP! How can I help?", sender: "bot" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const endRef = useRef(null);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // 1. Add User Message
    const userMsg = { 
      id: Date.now(), 
      text: inputValue, 
      sender: "user" 
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // 2. Simulate Bot Response
    setTimeout(() => {
      let botText = "That's interesting! Tell me more.";
      if (inputValue.toLowerCase().includes("react")) {
        botText = "React is a JavaScript library for building user interfaces!";
      } else if (inputValue.toLowerCase().includes("state")) {
        botText = "State is how components 'remember' things.";
      }

      const botMsg = { 
        id: Date.now() + 1, 
        text: botText, 
        sender: "bot" 
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1000);
  };

  // Scroll to bottom when messages change
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-[300px] border rounded-lg overflow-hidden bg-white dark:bg-slate-800">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 dark:bg-slate-900">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={\`max-w-[80%] p-3 rounded-lg text-sm \${
              msg.sender === "user" 
                ? "bg-brand-600 text-white ml-auto rounded-br-none" 
                : "bg-white dark:bg-slate-700 dark:text-white border shadow-sm mr-auto rounded-bl-none"
            }\`}
          >
            {msg.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white dark:bg-slate-800 border-t flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 border rounded-md dark:bg-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <button 
          onClick={handleSend}
          className="px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatApp;`;

// Topics Data
export const TOPICS: Topic[] = [
  {
    id: "introduction",
    title: "Introduction",
    badges: ["General", "Welcome"],
    overview: "Welcome to the Modern Full Stack Web Development FDP. This playground is designed to help you experiment with React concepts instantly.",
    keyPoints: [
      "Navigate topics using the sidebar.",
      "Read the brief explanations.",
      "Experiment with the code in the live editor.",
      "Use 'Presentation Mode' for classroom teaching."
    ],
    examples: [], // No code examples for intro
    teacherNotes: {
      tips: ["Start here to orient the faculty.", "Demonstrate the 'Light/Dark' mode and 'Presentation Mode' immediately."],
      misconceptions: ["This is not a full IDE, but a concept demonstrator."],
      questions: ["How many of you have used VS Code before?"]
    }
  },
  {
    id: "usestate",
    title: "useState Hook",
    subtitle: "React's Memory Box",
    badges: ["Core", "State", "Hooks"],
    overview: "useState lets a component 'remember' information between renders. Unlike normal variables, updating state triggers React to re-paint the screen.",
    keyPoints: [
      "Returns a pair: the current state value and a function to update it.",
      "Never modify state directly (e.g., count = 5). Always use the setter.",
      "State updates trigger a re-render of the component."
    ],
    teacherNotes: {
      tips: ["Compare state to a 'snapshot' of data.", "Emphasize destructuring syntax `const [a, b] = ...`"],
      misconceptions: ["Updating state is immediate (it's actually scheduled/asynchronous).", "You can use standard variables for UI updates (React won't know to redraw)."],
      questions: ["What happens if we just use `let count = 0` and increment it?"]
    },
    examples: [
      {
        id: "counter",
        title: "Example A: Simple Counter",
        level: "Beginner",
        tags: ["useState", "Events"],
        descriptionBullets: [
          "Initializes count at 0.",
          "Updates count using setCount when buttons are clicked.",
          "Observe how the UI number changes instantly."
        ],
        initialCode: COUNTER_EXAMPLE
      }
    ]
  },
  {
    id: "useeffect",
    title: "useEffect Hook",
    subtitle: "Side Effects & Lifecycle",
    badges: ["Core", "Hooks", "Async"],
    overview: "useEffect allows you to perform side effects in functional components. This includes things like data fetching, manual DOM manipulation, or timers.",
    keyPoints: [
      "Runs after every render by default.",
      "The dependency array [] controls when it runs.",
      "Empty array [] means 'run once on mount'.",
      "Return a function for cleanup (like componentWillUnmount)."
    ],
    examples: [
      {
        id: "doc-title",
        title: "Example A: Document Title Updater",
        level: "Intermediate",
        tags: ["useEffect", "DOM"],
        descriptionBullets: [
          "Syncs the React state with the browser tab title.",
          "Runs only when 'count' changes due to the dependency array.",
          "Check the browser tab text when you click the button."
        ],
        initialCode: USE_EFFECT_TITLE_EXAMPLE
      }
    ]
  },
  {
    id: "lists",
    title: "List Rendering",
    badges: ["UI", "Arrays"],
    overview: "Rendering lists of data is a common task. In React, we typically use the JavaScript .map() function to transform an array of data into an array of JSX elements.",
    keyPoints: [
      "Use .map() inside curly braces {}.",
      "Always provide a unique 'key' prop to the top-level element.",
      "Keys help React identify which items have changed, added, or removed."
    ],
    examples: [
      {
        id: "dept-list",
        title: "Example A: Department Cards",
        level: "Beginner",
        tags: ["map", "Lists", "Styling"],
        descriptionBullets: [
          "Iterates over a constant array of department objects.",
          "Renders a styled card for each department.",
          "Uses dynamic class names for colors."
        ],
        initialCode: LIST_RENDERING_EXAMPLE
      }
    ]
  },
  {
    id: "mini-project-chat",
    title: "Mini Project: Chat UI",
    subtitle: "Putting it all together",
    badges: ["Project", "Advanced", "State"],
    overview: "A simple chat interface demonstrating list rendering, state management for messages, input handling, and automated responses.",
    keyPoints: [
      "Manages an array of message objects in state.",
      "Handles form submission (Enter key or button).",
      "Simulates an asynchronous bot response using setTimeout."
    ],
    teacherNotes: {
      tips: ["Explain the difference between the message history (array) and the current input (string).", "Show how scrolling is handled with useRef (optional but cool)."],
      misconceptions: ["Complex apps need complex tools (Redux) immediately. State is often enough."],
      questions: ["How would we connect this to a real backend?"]
    },
    examples: [
      {
        id: "chat-ui",
        title: "Interactive Chat Interface",
        level: "Advanced",
        tags: ["Complex State", "Forms", "Effects"],
        descriptionBullets: [
          "Type 'React' or 'State' to get specific replies.",
          "Notice the scroll-to-bottom effect when a message is added.",
          "Combines useState, useEffect, and useRef."
        ],
        initialCode: CHAT_EXAMPLE
      }
    ]
  }
];