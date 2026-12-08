const TUTORIAL_IDS=['connect','classroom','printing','managebac','powerschool','ai','help'];
// Correct answers and explanations live only in trusted backend code. Client-submitted scores are ignored.
const QUIZZES={
connect:[{correct:1,explanation:'The profile menu shows which account is active.'},{correct:0,explanation:'A staff member can help troubleshoot without you sharing your password.'},{correct:1,explanation:'Use school-provided instructions. Do not guess credentials or borrow another account.'}],
classroom:[{correct:0,explanation:'Attaching adds a file; Turn in submits the assignment.'},{correct:1,explanation:'Read the teacher’s instructions and ask rather than guess.'},{correct:0,explanation:'Check and replace the attachment before submission.'}],
printing:[{correct:1,explanation:'Enter just page 3 in the custom page range.'},{correct:0,explanation:'Confirm the printer selection before sending the job.'},{correct:0,explanation:'MacBook print settings open from File > Print or Command-P.'}],
managebac:[{correct:0,explanation:'TIS staff can confirm which students should use the platform.'},{correct:0,explanation:'Read the actual teacher-posted task and confirm its date.'},{correct:0,explanation:'The teacher can clarify course access and task details.'}],
powerschool:[{correct:0,explanation:'Ask staff to verify an incorrect record; do not change official information yourself.'},{correct:0,explanation:'Portal features vary. Follow confirmed instructions or ask staff.'},{correct:0,explanation:'A blank section does not automatically mean a zero.'}],
ai:[
  {correct:1,explanation:'The restriction applies to the whole assignment, including work at home. Disclosure does not give permission.'},
  {correct:0,explanation:'An image is generated content. Identify it and cite it so your audience knows where it came from.'},
  {correct:2,explanation:'Feedback on headings addresses organization. Your interpretation, reasoning and conclusions must be your own.'}
],
help:[{correct:0,explanation:'In-person staff can help you reach IT support when you cannot log in.'},{correct:0,explanation:'Useful requests explain what you tried, what happened, and the device. Never include a password.'},{correct:0,explanation:'Your teacher can clarify assignment instructions.'}]
};
module.exports={TUTORIAL_IDS,QUIZZES};
