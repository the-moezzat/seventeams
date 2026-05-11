import {
  experimentsByLevel,
  nonClassroomExperimentsOptions,
} from "../../../../data/expermients";

const options = {
  curriculum: {
    name: "curriculum",
    value: "curriculum",
    chapters: {
      fourthPrimary: {
        name: "fourth_primary",
        value: "fourthPrimary",
        expermients: experimentsByLevel.fourthPrimary,
      },
      fifthPrimary: {
        name: "fifth_primary",
        value: "fifthPrimary",
        expermients: experimentsByLevel.fifthPrimary,
      },
      sixthPrimary: {
        name: "sixth_primary",
        value: "sixthPrimary",
        expermients: experimentsByLevel.sixthPrimary,
      },
    },
  },
  non_curriculum: {
    name: "non_curriculum",
    value: "non_curriculum",
    chapters: {
      all: {
        name: "non_classroom_experiments",
        value: "all",
        expermients: nonClassroomExperimentsOptions,
      },
    },
  },
};

export default options;
