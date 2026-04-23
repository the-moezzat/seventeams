import {
  curriculumSecondaryExperiments,
  nonClassroomExperimentsOptions,
} from "../../../../data/expermients";

const options = {
  curriculum: {
    name: "curriculum",
    value: "curriculum",
    chapters: {
      firstSecondary: {
        name: "first_secondary",
        value: "firstSecondary",
        expermients: curriculumSecondaryExperiments,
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
