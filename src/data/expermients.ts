import LiquidExpirment from "../assets/SelectCourse/SelectExpriment/Chemistry/liquid.svg";
import HeatExpriment from "../assets/SelectCourse/SelectExpriment/Chemistry/heat.svg";
import DenistyOfWood from "../assets/SelectCourse/SelectExpriment/Chemistry/DensityOfWood.svg";
import VolumeCalculation from "../assets/SelectCourse/SelectExpriment/Chemistry/size.svg";
import CharlesLaw from "../assets/SelectCourse/SelectExpriment/Chemistry/Charles.svg";
import SizeOfMole from "../assets/SelectCourse/SelectExpriment/Chemistry/SizeOfMole.svg";
import labtech from "../assets/SelectCourse/SelectExpriment/Chemistry/lab_tech.png";
import boylelaw from "../assets/SelectCourse/SelectExpriment/Chemistry/boyle_law.png";
import MetalsIcon from "../assets/SelectCourse/SelectExpriment/Chemistry/metals.svg";
import BoilingPoints from "../assets/SelectCourse/SelectExpriment/Chemistry/BoilingPoints.svg";
import SaltGetting from "../assets/SelectCourse/SelectExpriment/Chemistry/SaltGetting.svg";
import ObservingLimitingReactant from "../assets/SelectCourse/SelectExpriment/Chemistry/ObservingLimitingReactant.svg";
import SolubilityCurve from "../assets/SelectCourse/SelectExpriment/Chemistry/SolubilityCurve.svg";
import CombustionOfWax from "../assets/SelectCourse/SelectExpriment/Chemistry/CombustionOfWax.svg";
import TempOfReaction from "../assets/SelectCourse/SelectExpriment/Chemistry/TempOfReaction.svg";
import PropertiesOfWater from "../assets/SelectCourse/SelectExpriment/Chemistry/PropertiesOfWater.svg";
// Physics
import GeigerDevice from "../assets/SelectCourse/SelectExpriment/Physics/GeigerDevice.svg";
import Inertia from "../assets/SelectCourse/SelectExpriment/Physics/Inertia.svg";
import Torque from "../assets/SelectCourse/SelectExpriment/Physics/torque.png";
import swinging from "../assets/SelectCourse/SelectExpriment/Physics/swinging.png";
import BallRolling from "@/assets/SelectCourse/SelectExpriment/Physics/BallRolling.svg";
import RocksFloating from "@/assets/SelectCourse/SelectExpriment/Physics/RocksFloating.svg";
import CarPosition from "@/assets/SelectCourse/SelectExpriment/Physics/CarPosition.svg";
import ConservationOfEnergy from "@/assets/SelectCourse/SelectExpriment/Physics/ConservationOfEnergy.svg";
import MassAndVolume from "@/assets/SelectCourse/SelectExpriment/Physics/MassAndVolume.svg";
import ForceOnTrain from "@/assets/SelectCourse/SelectExpriment/Physics/ForceOnTrain.svg";
import SlidingAngle from "@/assets/SelectCourse/SelectExpriment/Physics/SlidingAngle.svg";
import Electroplating from "@/assets/SelectCourse/SelectExpriment/Physics/Electroplating.svg";
/** Named headset icons — filenames match experiment concepts. */
import expIconLabTools from "@/assets/experiment-icons/lab-tools.png";
import expIconPrayer from "@/assets/experiment-icons/prayer.png";
/** Public VR apps without a dedicated icon yet — reuse a neutral label. */
const expIconPublicAppDefault = expIconLabTools;

export const chemistryOptions = [
  {
    value: "bf018686-aa10-40ba-99b8-a2d272110bb3",
    title: "LiquidViscosity",
    icon: LiquidExpirment,
    name: "liquid_viscosity",
  },
  {
    value: "ace39607-1086-4ec6-a207-76969e5419c8",
    title: "EffectiveUseOfBunsenBurner",
    icon: HeatExpriment,
    name: "effective_use_of_bunsen_burner",
  },
  {
    value: "e196ece4-990a-4944-8940-00ccc9de50a3",
    title: "DensityOfWood",
    icon: DenistyOfWood,
    name: "density_of_wood",
  },
  {
    value: "ca7823aa-2a14-49d5-b509-d218c68bf892",
    title: "VolumeCalculation",
    icon: VolumeCalculation,
    name: "volume_calculation",
  },
  {
    value: "f07fc617-1414-49bc-b042-4d308d0625b4",
    title: "Charles",
    icon: CharlesLaw,
    name: "charles_law",
  },
  {
    value: "b5161b4a-e770-48f6-9e2a-4a732996bd15",
    title: "SizeOfMole",
    icon: SizeOfMole,
    name: "size_of_mole",
  },
  {
    value: "4b803916-3f01-4db8-a695-512dcae1a56a",
    title: "labtech",
    icon: labtech,
    name: "lab_tech",
  },
  {
    value: "0413a1cf-6c35-4cfb-9c57-f9bbc41b255c",
    title: "boylelaw",
    icon: boylelaw,
    name: "boyle_law",
  },
  {
    value: "e565686a-1df0-4798-9690-44c0cafdf24f",
    title: "Metals Test",
    icon: MetalsIcon,
    name: "metals_test",
  },
  {
    value: "3c197836-df26-4dfd-9bce-50bbe71d80fd",
    title: "BoilingPoints",
    icon: BoilingPoints,
    name: "BoilingPoints",
  },
  {
    value: "d0be4668-a1b2-4ed5-a47b-fa3218a055b2",
    title: "SaltGetting",
    icon: SaltGetting,
    name: "SaltGetting",
  },
  {
    value: "dc578033-729e-49e7-b8ff-e43f23e1e3c5",
    title: "ObservingLimitingReactant",
    icon: ObservingLimitingReactant,
    name: "ObservingLimitingReactant",
  },
  {
    value: "75fd9566-a2c0-472c-a149-5671715f26c2",
    title: "SolubilityCurve",
    icon: SolubilityCurve,
    name: "SolubilityCurve",
  },
  {
    value: "299b30a9-cc2b-4d90-91c3-87a4e17c181e",
    title: "CombustionOfWax",
    icon: CombustionOfWax,
    name: "CombustionOfWax",
  },
  {
    value: "fad58648-c419-4701-981a-b8707446074b",
    title: "TempOfReaction",
    icon: TempOfReaction,
    name: "TempOfReaction",
  },
  {
    value: "131ae8f7-b85f-49a8-802e-cde696f1c5db",
    title: "PropertiesOfWater",
    icon: PropertiesOfWater,
    name: "PropertiesOfWater",
  },
];

export const physicsOptions = [
  {
    value: "e453806f-6e02-456d-8dd1-2927ee64eb8a",
    title: "GeigerDevice",
    icon: GeigerDevice,
    name: "geiger_device",
  },
  {
    value: "3692ce59-e5fd-4d60-aad6-0ae42b08f910",
    title: "Inertia",
    icon: Inertia,
    name: "inertia",
  },
  {
    value: "4b803916-3f01-4db8-a685-512dcxe1a56a",
    title: "Torque",
    icon: Torque,
    name: "torque",
  },
  {
    value: "319c29ea-e854-4bac-b0a2-383cf089c8f1",
    title: "swinging",
    icon: swinging,
    name: "swinging",
  },
  {
    value: "dfd8dce8-5f59-42d1-9b18-56c40c3fe2e2",
    title: "BallRolling",
    icon: BallRolling,
    name: "BallRolling",
  },
  {
    value: "21a3012e-e16f-4d82-bf3f-90e238346626",
    title: "RocksFloating",
    icon: RocksFloating,
    name: "RocksFloating",
  },
  {
    value: "a0d7cb31-c979-44d6-86cf-609485f98580",
    title: "CarPosition",
    icon: CarPosition,
    name: "CarPosition",
  },
  {
    value: "fad58648-c419-4701-985a-b8707446074b",
    title: "ConservationOfEnergy",
    icon: ConservationOfEnergy,
    name: "ConservationOfEnergy",
  },
  {
    value: "f5e8b6e5-6a9a-4b1b-9d1c-7a9b3d5f7e0d",
    title: "MassAndVolume",
    icon: MassAndVolume,
    name: "MassAndVolume",
  },
  {
    value: "135ae8f7-b85f-49a8-802e-cde696f1c5db",
    title: "ForceOnTrain",
    icon: ForceOnTrain,
    name: "ForceOnTrain",
  },
  {
    value: "a1b2c3d4-e5f6-4701-985a-b8707446074b",
    title: "SlidingAngle",
    icon: SlidingAngle,
    name: "SlidingAngle",
  },
  {
    value: "2dbf3ade-eb97-4702-ab63-929cc37dab3d",
    title: "Electroplating",
    icon: Electroplating,
    name: "Electroplating",
  },
];

// ========== Headset flow — synced with mobile `constants.dart` (allExperiments, allExperimentsForNonLevels) ==========
export const PACKAGE_SCIENCE_EXPERIMENTS = "com.SevenTeams.ScienceExperiments";
export const PACKAGE_PUBLIC_EXPERIMENTS = "com.SevenTeams.PublicExperiments";

export type HeadsetExperimentOption = {
  value: string;
  name: string;
  title: string;
  icon: any;
  packageName: string;
};

function headsetExp(
  id: string,
  title: string,
  nameKey: string,
  icon: any,
  packageName: string = PACKAGE_SCIENCE_EXPERIMENTS,
): HeadsetExperimentOption {
  return { value: id, title, name: nameKey, icon, packageName };
}

/**
 * Flutter `ConstantsData.allLevels` indices 3–5 map to رابع / خامس / سادس ابتدائي.
 * Same experiment rows as `constants.dart` → `allExperiments`.
 */
const PRIMARY_EXPERIMENT_DEFINITIONS: ReadonlyArray<{
  readonly id: string;
  readonly levels: readonly number[];
}> = [
  { id: "ChemicalChanges", levels: [3, 4, 5] },
  { id: "PhysicalChanges", levels: [3] },
  { id: "ColloidalAndSuspension", levels: [5] },
  { id: "MagneticLines", levels: [5] },
  { id: "MeasuringMassAndVolume", levels: [4] },
  { id: "Metal_NonMetal", levels: [4] },
  { id: "ElectroMagnet", levels: [3, 5] },
  { id: "ForceMotion", levels: [3] },
  { id: "GlassSpeed", levels: [3] },
  { id: "InertiaPrimary", levels: [3] },
  { id: "MagnetEffect", levels: [3] },
  { id: "Potential and kinetic energy", levels: [4] },
  { id: "Solubility", levels: [5] },
  { id: "AcidsAndBases", levels: [5] },
  { id: "Levers", levels: [4] },
  { id: "DensityComparison", levels: [3] },
  { id: "Electricity", levels: [3, 5] },
  { id: "ThermalConductionAndConvection", levels: [3] },
  { id: "ObjectFallingAgainstAir", levels: [5] },
  { id: "SeriesAndParallelCircuits", levels: [3] },
  { id: "MixturesFiltering", levels: [3] },
  { id: "WaterDistillation", levels: [3, 5] },
  { id: "Water Soil and Gravel", levels: [3] },
  { id: "SolarAndLunarEclipses", levels: [3, 5] },
  { id: "MassAndChemicalChanges", levels: [4] },
  { id: "LightReflection", levels: [4] },
  { id: "MeltingIce", levels: [4] },
  { id: "RainDrops", levels: [4] },
  { id: "ConeTornado", levels: [4] },
  { id: "MetalProperties", levels: [3] },
  { id: "MeetingOfAirMasses", levels: [4] },
  { id: "EnergyChangeDueToGravity", levels: [4] },
  { id: "Energy_Measurement_Experiment", levels: [4] },
  { id: "ElectricalConductivity", levels: [4] },
  { id: "LightRefraction", levels: [4] },
  { id: "LightReflection2", levels: [4] },
  { id: "Sublimation", levels: [5] },
  { id: "SaturatedSolution", levels: [5] },
  { id: "FacesOfMoon", levels: [5] },
];

function primaryHeadsetOption(row: { id: string }): HeadsetExperimentOption {
  return headsetExp(row.id, row.id, row.id, expIconLabTools);
}

function primaryExperimentsForDartLevel(dartLevelIndex: number): HeadsetExperimentOption[] {
  return PRIMARY_EXPERIMENT_DEFINITIONS.filter((d) => d.levels.includes(dartLevelIndex)).map(
    primaryHeadsetOption,
  );
}

/** Same ids / English titles / package as Flutter `allExperiments` (`ScienceExperiments`). */
export const primaryScienceExperiments: HeadsetExperimentOption[] =
  PRIMARY_EXPERIMENT_DEFINITIONS.map(primaryHeadsetOption);

/** Non-classroom — Dart `allExperimentsForNonLevels` / `packageName: PublicExperiments`. */
export const nonClassroomExperimentsOptions: HeadsetExperimentOption[] = [
  headsetExp("SolarSystemFirst", "SolarSystemFirst", "SolarSystemFirst", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("BloodCellsFirst", "BloodCellsFirst", "BloodCellsFirst", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("EnglishLetterMatch", "EnglishLetterMatch", "EnglishLetterMatch", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("ArabicAlphabets", "ArabicAlphabets", "ArabicAlphabets", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("RobotInstallation", "RobotInstallation", "RobotInstallation", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("PCBuild", "PCBuild", "PCBuild", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("SolarEclips_Journey", "SolarEclips_Journey", "SolarEclips_Journey", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("LunarEclips_Journey", "LunarEclips_Journey", "LunarEclips_Journey", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("Painting_2", "Painting_2", "Painting_2", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("Coloring_2", "Coloring_2", "Coloring_2", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("ArabicPrepositions", "ArabicPrepositions", "ArabicPrepositions", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("EnglishPrepositions", "EnglishPrepositions", "EnglishPrepositions", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("Prayer", "Prayer", "Prayer", expIconPrayer, PACKAGE_PUBLIC_EXPERIMENTS),
  headsetExp("Ablution", "Ablution", "Ablution", expIconPublicAppDefault, PACKAGE_PUBLIC_EXPERIMENTS),
];

export const experimentsByLevel: Record<string, HeadsetExperimentOption[]> = {
  fourthPrimary: primaryExperimentsForDartLevel(3),
  fifthPrimary: primaryExperimentsForDartLevel(4),
  sixthPrimary: primaryExperimentsForDartLevel(5),
};

export const scienceOptions: HeadsetExperimentOption[] = [
  ...primaryScienceExperiments,
  ...nonClassroomExperimentsOptions,
];

const nonCurriculumExperimentIdSet = new Set(
  nonClassroomExperimentsOptions.map((o) => o.value),
);

/** Public / non-classroom experiments — not part of the science curriculum track. */
export function isNonCurriculumExperiment(
  exprimentId: string,
  exprimentName?: string,
): boolean {
  if (nonCurriculumExperimentIdSet.has(exprimentId)) return true;
  if (exprimentName && nonCurriculumExperimentIdSet.has(exprimentName)) {
    return true;
  }
  return nonClassroomExperimentsOptions.some(
    (o) =>
      o.title === exprimentName ||
      o.title === exprimentId ||
      o.name === exprimentName,
  );
}

type ExperimentTranslationFn = (key: string) => string;

/**
 * Localized experiment title: try API name and id, then headset registry keys (`name` / `title`).
 */
export function translateExperimentDisplayName(
  exprimentId: string,
  exprimentName: string,
  getTranslation: ExperimentTranslationFn,
): string {
  const registryOption = scienceOptions.find(
    (o) =>
      o.value === exprimentId ||
      o.value === exprimentName ||
      o.title === exprimentName ||
      o.name === exprimentName,
  );

  const keysToTry = [
    exprimentName,
    exprimentId,
    registryOption?.name,
    registryOption?.title,
  ].filter((k): k is string => Boolean(k));

  for (const key of keysToTry) {
    const translated = getTranslation(key);
    if (translated !== key) return translated;
  }

  return exprimentName || exprimentId;
}

type ExperimentIdLookup = Pick<HeadsetExperimentOption, "value" | "title" | "name">;

function matchesExperimentRegistry(
  exprimentId: string,
  exprimentName: string | undefined,
  options: readonly ExperimentIdLookup[],
): boolean {
  return options.some(
    (o) =>
      o.value === exprimentId ||
      o.value === exprimentName ||
      o.title === exprimentId ||
      o.title === exprimentName ||
      o.name === exprimentId ||
      o.name === exprimentName,
  );
}

/** High-level bucket from `expermients.ts` lists (curriculum VR, public apps, chemistry/physics UUIDs). */
export type ExperimentKind =
  | "curriculum"
  | "non_curriculum"
  | "chemistry"
  | "physics"
  | "unknown";

export function getExperimentKind(
  exprimentId: string,
  exprimentName?: string,
): ExperimentKind {
  if (isNonCurriculumExperiment(exprimentId, exprimentName)) {
    return "non_curriculum";
  }
  if (matchesExperimentRegistry(exprimentId, exprimentName, primaryScienceExperiments)) {
    return "curriculum";
  }
  if (matchesExperimentRegistry(exprimentId, exprimentName, physicsOptions)) {
    return "physics";
  }
  if (matchesExperimentRegistry(exprimentId, exprimentName, chemistryOptions)) {
    return "chemistry";
  }
  return "unknown";
}

// export const scienceOptions = [
//   {
//     value: "00fc5a0d-d152-4a09-8485-312464904dff",
//     title: "DensityComparison",
//     icon: ForceOnTrain,
//     name: "DensityComparison",
//   },
//   {
//     value: "02424f18-0739-41ac-8b76-d894c58b32df",
//     title: "Potential and kinetic energy",
//     icon: ForceOnTrain,
//     name: "Potential and kinetic energy",
//   },
//   {
//     value: "027bda18-b6fc-43c2-874c-1fcc3faa98e1",
//     title: "GlassSpeed",
//     icon: ForceOnTrain,
//     name: "GlassSpeed",
//   },
//   {
//     value: "0413a1cf-6c35-4cfb-9c57-f9bbc41b255c",
//     title: "boyle_law",
//     icon: ForceOnTrain,
//     name: "boyle_law",
//   },
//   {
//     value: "04bfd850-9412-4439-8b9b-68c6370ebc84",
//     title: "ElectricalConductivity",
//     icon: ForceOnTrain,
//     name: "ElectricalConductivity",
//   },
//   {
//     value: "0713dac7-f318-4ec0-8951-f299308cc535",
//     title: "ObjectFallingAgainstAir",
//     icon: ForceOnTrain,
//     name: "ObjectFallingAgainstAir",
//   },
//   {
//     value: "111fb3d4-fb11-4a31-8e86-c4fb40ab29b5",
//     title: "Solubility",
//     icon: ForceOnTrain,
//     name: "Solubility",
//   },
//   {
//     value: "131ae8f7-b85f-49a8-802e-cde696f1c5db",
//     title: "PropertiesOfWater",
//     icon: ForceOnTrain,
//     name: "PropertiesOfWater",
//   },
//   {
//     value: "135ae8f7-b85f-49a8-802e-cde696f1c5db",
//     title: "ForceOnTrain",
//     icon: ForceOnTrain,
//     name: "ForceOnTrain",
//   },
//   {
//     value: "18a18920-7f33-4ca3-b9c4-ea2f59d31958",
//     title: "MagnetEffect",
//     icon: ForceOnTrain,
//     name: "MagnetEffect",
//   },
//   {
//     value: "21a3012e-e16f-4d82-bf3f-90e238346626",
//     title: "RocksFloating",
//     icon: ForceOnTrain,
//     name: "RocksFloating",
//   },
//   {
//     value: "299b30a9-cc2b-4d90-91c3-87a4e17c181e",
//     title: "CombustionOfWax",
//     icon: ForceOnTrain,
//     name: "CombustionOfWax",
//   },
//   {
//     value: "2dbf3ade-eb97-4702-ab63-929cc37dab3d",
//     title: "Electroplating",
//     icon: ForceOnTrain,
//     name: "Electroplating",
//   },
//   {
//     value: "319c29ea-e854-4bac-b0a2-383cf089c8f1",
//     title: "swinging",
//     icon: ForceOnTrain,
//     name: "swinging",
//   },
//   {
//     value: "32980f7b-4c07-4be0-9206-cb1a50a49f30",
//     title: "Levers",
//     icon: ForceOnTrain,
//     name: "Levers",
//   },
//   {
//     value: "3692ce59-e5fd-4d60-aad6-0ae42b08f910",
//     title: "inertia",
//     icon: ForceOnTrain,
//     name: "inertia",
//   },
//   {
//     value: "36b6b81c-a481-4635-91f8-2e3cdb66c258",
//     title: "Water Soil and Gravel",
//     icon: ForceOnTrain,
//     name: "Water Soil and Gravel",
//   },
//   {
//     value: "38357c25-b635-4f26-8db1-8b5344d8913c",
//     title: "SolarAndLunarEclipses",
//     icon: ForceOnTrain,
//     name: "SolarAndLunarEclipses",
//   },
//   {
//     value: "3c197836-df26-4dfd-9bce-50bbe71d80fd",
//     title: "BoilingPoints",
//     icon: ForceOnTrain,
//     name: "BoilingPoints",
//   },
//   {
//     value: "4ab74b88-0f50-452e-82c2-7838ab840853",
//     title: "ElectroMagnet",
//     icon: ForceOnTrain,
//     name: "ElectroMagnet",
//   },
//   {
//     value: "4b803916-3f01-4db8-a685-512dcxe1a56a",
//     title: "torque",
//     icon: ForceOnTrain,
//     name: "torque",
//   },
//   {
//     value: "4b803916-3f01-4db8-a695-512dcae1a56a",
//     title: "lab_tech",
//     icon: ForceOnTrain,
//     name: "lab_tech",
//   },
//   {
//     value: "50e10c0e-13f3-41d9-9ebf-0277bef393e5",
//     title: "MeetingOfAirMasses",
//     icon: ForceOnTrain,
//     name: "MeetingOfAirMasses",
//   },
//   {
//     value: "55846709-f9e8-4952-9ec1-1cee613c8cac",
//     title: "MetalProperties",
//     icon: ForceOnTrain,
//     name: "MetalProperties",
//   },
//   {
//     value: "58a6166c-4ebf-4dbd-ad6f-f54d6ded1b9a",
//     title: "MassAndChemicalChanges",
//     icon: ForceOnTrain,
//     name: "MassAndChemicalChanges",
//   },
//   {
//     value: "63718ea6-7b60-45d0-8a83-0df5a7eac454",
//     title: "MagneticLines",
//     icon: ForceOnTrain,
//     name: "MagneticLines",
//   },
//   {
//     value: "69cac8d5-48b5-45a7-ba39-56921ebd5f2d",
//     title: "AcidsAndBases",
//     icon: ForceOnTrain,
//     name: "AcidsAndBases",
//   },
//   {
//     value: "6a2513fc-f9b8-4aed-b8a8-6852a10f8b57",
//     title: "ConservationOfEnergy",
//     icon: ForceOnTrain,
//     name: "ConservationOfEnergy",
//   },
//   {
//     value: "7414bb27-bccc-4237-8e72-f5222dcfa7e6",
//     title: "WaterDistillation",
//     icon: ForceOnTrain,
//     name: "WaterDistillation",
//   },
//   {
//     value: "75089184-dbfe-4241-ae37-09099928c790",
//     title: "InertiaPrimary",
//     icon: ForceOnTrain,
//     name: "InertiaPrimary",
//   },
//   {
//     value: "75fd9566-a2c0-472c-a149-5671715f26c2",
//     title: "SolubilityCurve",
//     icon: ForceOnTrain,
//     name: "SolubilityCurve",
//   },
//   {
//     value: "80dd1fce-efe4-40a2-a297-4ddf1a5de72f",
//     title: "EnergyChangeDueToGravity",
//     icon: ForceOnTrain,
//     name: "EnergyChangeDueToGravity",
//   },
//   {
//     value: "8545015d-864a-469e-8360-7bce6932eb9a",
//     title: "ConeTornado",
//     icon: ForceOnTrain,
//     name: "ConeTornado",
//   },
//   {
//     value: "88def1f7-ccf3-4a19-ac1e-e0f4ac13315d",
//     title: "MixturesFiltering",
//     icon: ForceOnTrain,
//     name: "MixturesFiltering",
//   },
//   {
//     value: "8defafcb-1be5-4b42-be3d-0d6f0be7b76d",
//     title: "ColloidalAndSuspension",
//     icon: ForceOnTrain,
//     name: "ColloidalAndSuspension",
//   },
//   {
//     value: "96761216-cc1f-419b-93a2-40436cfbf801",
//     title: "RainDrops",
//     icon: ForceOnTrain,
//     name: "RainDrops",
//   },
//   {
//     value: "96b79d02-cd38-4526-9cad-173a02611f85",
//     title: "FloatandSink",
//     icon: ForceOnTrain,
//     name: "FloatandSink",
//   },
//   {
//     value: "985d25f7-e7a7-4d96-aed2-a8741e49f199",
//     title: "LightReflection",
//     icon: ForceOnTrain,
//     name: "LightReflection",
//   },
//   {
//     value: "9ca881ec-395b-4a00-b2bb-d23bcd7fe611",
//     title: "ChemicalChanges",
//     icon: ForceOnTrain,
//     name: "ChemicalChanges",
//   },
//   {
//     value: "a0d7cb31-c979-44d6-86cf-609485f98580",
//     title: "CarPosition",
//     icon: ForceOnTrain,
//     name: "CarPosition",
//   },
//   {
//     value: "a5f3b3f0-60ab-410a-a6e5-027b2db50a5b",
//     title: "MeltingIce",
//     icon: ForceOnTrain,
//     name: "MeltingIce",
//   },
//   {
//     value: "ace39607-1086-4ec6-a207-76969e5419c8",
//     title: "effective_use_of_bunsen_burner",
//     icon: ForceOnTrain,
//     name: "effective_use_of_bunsen_burner",
//   },
//   {
//     value: "b5161b4a-e770-48f6-9e2a-4a732996bd15",
//     title: "size_of_mole",
//     icon: ForceOnTrain,
//     name: "size_of_mole",
//   },
//   {
//     value: "bf018686-aa10-40ba-99b8-a2d272110bb3",
//     title: "liquid_viscosity",
//     icon: ForceOnTrain,
//     name: "liquid_viscosity",
//   },
//   {
//     value: "c703f254-2ea2-459b-bef1-26252b94e38f",
//     title: "Electricity",
//     icon: ForceOnTrain,
//     name: "Electricity",
//   },
//   {
//     value: "c75c38d7-3af2-465a-8ed1-28cdf3a074c8",
//     title: "SeriesAndParallelCircuits",
//     icon: ForceOnTrain,
//     name: "SeriesAndParallelCircuits",
//   },
//   {
//     value: "ca19b2ea-6870-43ba-8e7a-9a2752a3f27f",
//     title: "PhysicalChanges",
//     icon: ForceOnTrain,
//     name: "PhysicalChanges",
//   },
//   {
//     value: "ca7823aa-2a14-49d5-b509-d218c68bf892",
//     title: "volume_calculation",
//     icon: ForceOnTrain,
//     name: "volume_calculation",
//   },
//   {
//     value: "ccc0c335-5940-45d2-899b-f843b13f1cca",
//     title: "MeasuringMassAndVolume",
//     icon: ForceOnTrain,
//     name: "MeasuringMassAndVolume",
//   },
//   {
//     value: "d0be4668-a1b2-4ed5-a47b-fa3218a055b2",
//     title: "SaltGetting",
//     icon: ForceOnTrain,
//     name: "SaltGetting",
//   },
//   {
//     value: "dc578033-729e-49e7-b8ff-e43f23e1e3c5",
//     title: "ObservingLimitingReactant",
//     icon: ForceOnTrain,
//     name: "ObservingLimitingReactant",
//   },
//   {
//     value: "dfaa3121-4e0d-4f5c-9113-7bbd182cf580",
//     title: "ThermalCoductionAndConvection",
//     icon: ForceOnTrain,
//     name: "ThermalCoductionAndConvection",
//   },
//   {
//     value: "dfd8dce8-5f59-42d1-9b18-56c40c3fe2e2",
//     title: "BallRolling",
//     icon: ForceOnTrain,
//     name: "BallRolling",
//   },
//   {
//     value: "e196ece4-990a-4944-8940-00ccc9de50a3",
//     title: "density_of_wood",
//     icon: ForceOnTrain,
//     name: "density_of_wood",
//   },
//   {
//     value: "e453806f-6e02-456d-8dd1-2927ee64eb8a",
//     title: "geiger_device",
//     icon: ForceOnTrain,
//     name: "geiger_device",
//   },
//   {
//     value: "e49a85a4-0136-44c2-a6df-3d2544292275",
//     title: "Metal_NonMetal",
//     icon: ForceOnTrain,
//     name: "Metal_NonMetal",
//   },
//   {
//     value: "e565686a-1df0-4798-9690-44c0cafdf24f",
//     title: "metals_test",
//     icon: ForceOnTrain,
//     name: "metals_test",
//   },
//   {
//     value: "ee65578c-3b0d-4040-b089-b12a7836b4da",
//     title: "ForceMotion",
//     icon: ForceOnTrain,
//     name: "ForceMotion",
//   },
//   {
//     value: "f07fc617-1414-49bc-b042-4d308d0625b4",
//     title: "charles_law",
//     icon: ForceOnTrain,
//     name: "charles_law",
//   },
//   {
//     value: "f100f67e-8224-4db0-b2eb-014e90354f41",
//     title: "Energy_Measurement_Experiment",
//     icon: ForceOnTrain,
//     name: "Energy_Measurement_Experiment",
//   },
//   {
//     value: "f5e8b6e5-6a9a-4b1b-9d1c-7a9b3d5f7e0d",
//     title: "MassAndVolume",
//     icon: ForceOnTrain,
//     name: "MassAndVolume",
//   },
//   {
//     value: "fad58648-c419-4701-981a-b8707446074b",
//     title: "TempOfReaction",
//     icon: ForceOnTrain,
//     name: "TempOfReaction",
//   },
//   {
//     value: "fad58648-c419-4701-985a-b8707446074b",
//     title: "SlidingAngle",
//     icon: ForceOnTrain,
//     name: "SlidingAngle",
//   },
// ];
