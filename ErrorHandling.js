function mysteryOperation ()
{
	const outcome = Math.random(); // Generates a random number between 0 and 1.

	if (outcome < 0.5)
	{
		console.log("The operation is completed successfully!");
	}
	else
	{
		throw new Error("The operation is failed mysteriously!");
	}
}

const DaysofSuccessfulVacation = 13
const DaysOfUnsuccessfulVacation = 1
const DaysOfAttendance = 3
const DaysOfMissions = 20

let VacationsDays = 0

try { mysteryOperation ();
    VacationsDays += DaysofSuccessfulVacation;
}
catch (error) { console.log (error)
    VacationsDays =+ DaysOfUnsuccessfulVacation
}
finally {
    VacationsDays += DaysOfAttendance
    VacationsDays =+DaysOfMissions
}

console.log("TotalVacationDays", VacationsDays)