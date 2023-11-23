class Appointment{
    constructor(){
      this.__patient__ = null;
    }
    setPatient(patient){
        this.__patient__ = patient;
    }
    getPatient(){
        return this.__patient__;
    }
    scheduleAppointment(date) {

            console.log(`An appointment has been scheduled for `+ this.getPatient().fullName +` on `+ date);

      }
}

class Patient{
    constructor(fullName) {
        this.fullName = fullName;
      }
}

class Procedure extends Appointment{
    constructor(instructions) {
      super();
      this.instructions = instructions;
    }  
    scheduleAppointment(date) {
        super.scheduleAppointment(date);
        console.log("The following pre-procedure instructions have been provided to " + this.getPatient().fullName + ": " + this.instructions);
    }
  }

class Visit extends Appointment{
  constructor(complaint){
  super();
  this.__complaint__ = complaint;
}
    setComplaint(complaint) {
      this.__complaint__ = complaint;
    }
    getComplaint() {
      return this.__complaint__;
    }
    scheduleAppointment(date) {
        super.scheduleAppointment(date);
        console.log(this.getPatient().fullName + "'s appointment's main complaint has been recorded as: " + this.getComplaint());
    
    }
  }

  const john = new Patient("John Smith");
  const alice = new Patient("Alice Wonder");
  
  
  const ultrasound = new Procedure("Drink 3 glasses of water at least 1 hour before the procedure");
  const bloodwork = new Procedure("Fast 12h prior to your appointment");
  
  
  const johnUltrasound = new Procedure(ultrasound.instructions);
  johnUltrasound.setPatient(john);
  johnUltrasound.scheduleAppointment("Jan. 10th");
  
  
  const headache = new Visit("Persistant headaches");
  const johnHeadache = new Visit(headache.__complaint__);
  johnHeadache.setPatient(john);
  johnHeadache.setComplaint(johnHeadache.getComplaint());
  johnHeadache.scheduleAppointment("Feb. 1st");
  
  
  const aliceBloodwork = new Procedure(bloodwork.instructions);
  aliceBloodwork.setPatient(alice);
  aliceBloodwork.scheduleAppointment("Mar. 10th");
  
  
  const physical = new Visit("Yearly physical");
  const alicePhysical = new Visit(physical.__complaint__);
  alicePhysical.setPatient(alice);
  alicePhysical.setComplaint(alicePhysical.getComplaint());
  alicePhysical.scheduleAppointment("Apr. 1st");


//Do not touch
module.exports.Appointment=Appointment;
module.exports.Visit=Visit;
module.exports.Procedure=Procedure;
module.exports.Patient=Patient;
