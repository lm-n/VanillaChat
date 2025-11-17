let systemPrompt = "Provide only short answers of less than 200 words. No sexual or violent content. ";
let messages; 


function savePrompt() {
      systemPrompt = systemPrompt + document.getElementById("userInput").value;
      console.log("SystemPrompt:", systemPrompt);
      messages = [{
    content: systemPrompt,
    role: "system",
  },]
}

