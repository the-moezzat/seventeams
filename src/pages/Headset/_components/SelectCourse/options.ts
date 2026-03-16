import Chemistry from "../../../../assets/SelectCourse/SelectSubject/chemistry.svg";
import {
  experimentsByLevel,
  nonClassroomExperimentsOptions,
} from "../../../../data/expermients";

const options = {
  Science: {
    icon: Chemistry,
    name: "science",
    value: "science",
    chapters: {
      fourthPrimary: {
        icon: Chemistry,
        name: "fourth_primary",
        value: "fourthPrimary",
        expermients: experimentsByLevel.fourthPrimary,
      },
      fifthPrimary: {
        icon: Chemistry,
        name: "fifth_primary",
        value: "fifthPrimary",
        expermients: experimentsByLevel.fifthPrimary,
      },
      sixthPrimary: {
        icon: Chemistry,
        name: "sixth_primary",
        value: "sixthPrimary",
        expermients: experimentsByLevel.sixthPrimary,
      },
    },
  },
  non_classroom: {
    icon: Chemistry,
    name: "non_classroom_experiments",
    value: "non_classroom",
    chapters: {
      all: {
        icon: Chemistry,
        name: "non_classroom_experiments",
        value: "all",
        expermients: nonClassroomExperimentsOptions,
      },
    },
  },
  // Chemistry: {
  //   icon: Chemistry,
  //   name: 'chemistry',
  //   value : "chemistry",
  //   chapters : {
  //       first : {
  //         icon : Chemistry,
  //         name : 'chemistry 1',
  //         value : "first",
  //         expermients :  [
  //           ...chemistryOptions
  //         ],
  //       }
  //   }
  // },
  // Physics: {
  //   icon: Physics,
  //   name: 'physics',
  //   value : "physics",
  //   chapters : {
  //     first : {
  //       icon : Physics,
  //       name : 'physics 1',
  //       value : "first",
  //       expermients : [
  //         ...physicsOptions
  //     ],
  //     }
  //   }
  // },
};

export default options;
