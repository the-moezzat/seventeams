import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
  Chip,
  Progress,
} from '@nextui-org/react';
import useTranslationStore from '@/stores/LanguageStore';
import {
  getExperimentKind,
  isNonCurriculumExperiment,
  translateExperimentDisplayName,
  type ExperimentKind,
} from '@/data/expermients';

type Experiment = {
  expriment: {
    exprimentId: string;
    name: string;
    chapter?: {
      name: string;
      course?: {
        name: string;
      };
    };
  };
  progress: number;
  practicalTestGrade: number;
  theoreticalTestGrade: number;
  /** Total VR training time for this attempt, in minutes (API / student sessions). */
  totalTrainingTime: number;
  startedAt?: string;
  endedAt?: string;
};

type ExperimentsHistoryTableProps = {
  experiments: Experiment[];
  /** Shown under the section title (e.g. print-friendly report context). */
  studentName?: string;
};

function experimentKindLabel(
  kind: ExperimentKind,
  getTranslation: (key: string) => string,
): string {
  switch (kind) {
    case 'curriculum':
      return getTranslation('curriculum');
    case 'non_curriculum':
      return getTranslation('non_curriculum');
    case 'physics':
      return getTranslation('physics');
    case 'chemistry':
      return getTranslation('chemistry');
    default:
      return getTranslation('experiment_track_unknown');
  }
}

const ExperimentsHistoryTable = ({
  experiments,
  studentName,
}: ExperimentsHistoryTableProps) => {
  const { language, getTranslation } = useTranslationStore();

  const formatTrainingDuration = (totalMinutes: number): string => {
    if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) return '-';
    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.floor(totalMinutes % 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getProgressColor = (progress: number): 'danger' | 'warning' | 'success' => {
    if (progress < 33) return 'danger';
    if (progress < 66) return 'warning';
    return 'success';
  };

  const getGradeColor = (grade: number): 'danger' | 'warning' | 'primary' | 'success' => {
    if (grade < 50) return 'danger';
    if (grade < 70) return 'warning';
    if (grade < 90) return 'primary';
    return 'success';
  };

  return (
    <div className="flex flex-col gap-y-4">
      <div
        className="flex flex-col gap-1"
        style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
      >
        <h3 className="text-lg font-bold text-text-black dark:text-white">
          {getTranslation('experiments_history')}
        </h3>
        {studentName ? (
          <p className="text-sm text-[#929496] dark:text-[#EAEBEC]">
            <span className="font-semibold text-text-black/70 dark:text-white/70">
              {getTranslation('student_name')}:
            </span>{' '}
            <span className="text-text-black dark:text-white">{studentName}</span>
          </p>
        ) : null}
      </div>

      <Table
        isHeaderSticky
        classNames={{
          base: 'rounded-lg',
          wrapper: 'rounded-lg bg-white dark:bg-[#252A33] shadow-md max-h-[400px]',
          tr: 'border-b border-[#292d32]/20',
          th: 'bg-[#52d969]/[0.12] dark:bg-[#1F2329] dark:text-white text-xs',
        }}
        style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
      >
        <TableHeader>
          <TableColumn className="text-center">{getTranslation('experiment_name')}</TableColumn>
          <TableColumn className="text-center min-w-[100px]">
            {getTranslation('experiment_track')}
          </TableColumn>
          <TableColumn className="text-center">{getTranslation('chapter')}</TableColumn>
          <TableColumn className="text-center">{getTranslation('course')}</TableColumn>
          <TableColumn className="text-center w-[100px]">{getTranslation('progress')}</TableColumn>
          <TableColumn className="text-center">{getTranslation('practical_grade')}</TableColumn>
          <TableColumn className="text-center">{getTranslation('theoretical_grade')}</TableColumn>
          <TableColumn className="text-center">{getTranslation('started_at')}</TableColumn>
          <TableColumn className="text-center">{getTranslation('ended_at')}</TableColumn>
          <TableColumn className="text-center">{getTranslation('training_time')}</TableColumn>
        </TableHeader>
        <TableBody emptyContent={getTranslation('no_experiments_found')}>
          {experiments.map((exp, index) => {
            const isNonCurriculum = isNonCurriculumExperiment(
              exp.expriment.exprimentId,
              exp.expriment.name,
            );
            const experimentKind = getExperimentKind(
              exp.expriment.exprimentId,
              exp.expriment.name,
            );
            const kindLabel = experimentKindLabel(experimentKind, getTranslation);
            const displayName = translateExperimentDisplayName(
              exp.expriment.exprimentId,
              exp.expriment.name,
              getTranslation,
            );
            const chapterLabel =
              exp.expriment.chapter?.name ||
              (isNonCurriculum ? getTranslation('non_curriculum') : '-');
            const courseLabel = exp.expriment.chapter?.course?.name || '-';

            return (
            <TableRow key={`${exp.expriment.exprimentId}-${index}`}>
              <TableCell>
                <span className="text-text-black dark:text-white text-xs font-medium">
                  {displayName}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <span className="text-[#929496] dark:text-[#EAEBEC] text-[11px] font-medium">
                  {kindLabel}
                </span>
              </TableCell>
              <TableCell>
                <span className="text-[#929496] text-xs">
                  {chapterLabel}
                </span>
              </TableCell>
              <TableCell>
                <span className="text-[#929496] text-xs">
                  {courseLabel}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1 items-center">
                  <Progress 
                    value={exp.progress} 
                    color={getProgressColor(exp.progress)}
                    size="sm"
                    className="max-w-[80px]"
                  />
                  <span className="text-[10px] text-[#929496]">
                    {exp.progress.toFixed(0)}%
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-center">
                {isNonCurriculum ? (
                  <span className="text-[#929496] text-xs">—</span>
                ) : (
                <Chip 
                  size="sm" 
                  color={getGradeColor(exp.practicalTestGrade)}
                  variant="flat"
                >
                  {exp.practicalTestGrade.toFixed(1)}
                </Chip>
                )}
              </TableCell>
              <TableCell className="text-center">
                {isNonCurriculum ? (
                  <span className="text-[#929496] text-xs">—</span>
                ) : (
                <Chip 
                  size="sm" 
                  color={getGradeColor(exp.theoreticalTestGrade)}
                  variant="flat"
                >
                  {exp.theoreticalTestGrade.toFixed(1)}
                </Chip>
                )}
              </TableCell>
              <TableCell>
                <span className="text-[#929496] text-[10px]">
                  {formatDate(exp.startedAt)}
                </span>
              </TableCell>
              <TableCell>
                <span className="text-[#929496] text-[10px]">
                  {formatDate(exp.endedAt)}
                </span>
              </TableCell>
              <TableCell className="text-center">
                <span className="text-primary text-xs font-medium">
                  {formatTrainingDuration(exp.totalTrainingTime)}
                </span>
              </TableCell>
            </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default ExperimentsHistoryTable;

