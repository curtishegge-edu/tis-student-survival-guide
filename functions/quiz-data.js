const TUTORIAL_IDS=['connect','classroom','printing','managebac','powerschool','ai','gemini','flint','help'];
// Correct answers and explanations live only in trusted backend code. Client-submitted scores are ignored.
const QUIZZES={
connect:[{correct:1,explanation:'The profile menu shows which account is active.'},{correct:0,explanation:'A staff member can help troubleshoot without you sharing your password.'},{correct:1,explanation:'Use school-provided instructions. Do not guess credentials or borrow another account.'}],
classroom:[
  {
    "correct": 1,
    "explanation": "Classes are linked to your school account. If the class is still missing, ask your teacher."
  },
  {
    "correct": 2,
    "explanation": "Adding a file and turning in the assignment are separate steps."
  },
  {
    "correct": 0,
    "explanation": "Check the status on the assignment itself."
  }
],
printing:[
  {
    "correct": 1,
    "explanation": "Bring the device to IT for the printer software and the name of your building’s printer."
  },
  {
    "correct": 2,
    "explanation": "Page range chooses the pages. Copies chooses how many sets to print."
  },
  {
    "correct": 0,
    "explanation": "The selected destination determines where the job goes."
  }
],
managebac:[
  {
    "correct": 1,
    "explanation": "Use the class and task title together to identify the right instructions."
  },
  {
    "correct": 2,
    "explanation": "Check the actual task and clarify conflicting dates with the teacher."
  },
  {
    "correct": 0,
    "explanation": "Your course and account identify the access problem. Keep your password private."
  }
],
powerschool:[
  {
    "correct": 1,
    "explanation": "The office can verify the official schedule."
  },
  {
    "correct": 2,
    "explanation": "Identify the specific entry so staff can investigate."
  },
  {
    "correct": 0,
    "explanation": "A blank entry alone does not establish a grade."
  }
],
ai:[
  {correct:1,explanation:'The restriction applies to the whole assignment, including work at home. Disclosure does not give permission.'},
  {correct:0,explanation:'An image is generated content. Identify it and cite it so your audience knows where it came from.'},
  {correct:2,explanation:'Feedback on headings addresses organization. Your interpretation, reasoning and conclusions must be your own.'}
],
gemini:[
  {
    "correct": 1,
    "explanation": "Organizing your own notes stays within planning permission."
  },
  {
    "correct": 2,
    "explanation": "A fictional example lets you practise without sharing private details."
  },
  {
    "correct": 0,
    "explanation": "Acknowledge the planning help. Cite generated material if you incorporate it."
  }
],
flint:[
  {
    "correct": 1,
    "explanation": "The assigned activity carries the instructions for your task."
  },
  {
    "correct": 2,
    "explanation": "A hint leaves the next step and explanation to you."
  },
  {
    "correct": 0,
    "explanation": "Check feedback against reliable sources before using it."
  }
],
help:[{correct:0,explanation:'In-person staff can help you reach IT support when you cannot log in.'},{correct:0,explanation:'Useful requests explain what you tried, what happened, and the device. Never include a password.'},{correct:0,explanation:'Your teacher can clarify assignment instructions.'}]
};
module.exports={TUTORIAL_IDS,QUIZZES};
