import React from 'react';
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
import { cn } from '@/lib/utils';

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
  totalTrainingTime: number;
  startedAt?: string;
  endedAt?: string;
};

type ExperimentsHistoryTableProps = {
  experiments: Experiment[];
};

const ExperimentsHistoryTable = ({ experiments }: ExperimentsHistoryTableProps) => {
  const { language, getTranslation } = useTranslationStore();

  const formatTime = (seconds: number): string => {
    if (!seconds) return '-';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    }
    return `${secs}s`;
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
      <h3 
        className="text-lg font-bold text-text-black dark:text-white"
        style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
      >
        {getTranslation('experiments_history')}
      </h3>
      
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
          {experiments.map((exp, index) => (
            <TableRow key={`${exp.expriment.exprimentId}-${index}`}>
              <TableCell>
                <span className="text-text-black dark:text-white text-xs font-medium">
                  {getTranslation(exp.expriment.name) || exp.expriment.name}
                </span>
              </TableCell>
              <TableCell>
                <span className="text-[#929496] text-xs">
                  {exp.expriment.chapter?.name || '-'}
                </span>
              </TableCell>
              <TableCell>
                <span className="text-[#929496] text-xs">
                  {exp.expriment.chapter?.course?.name || '-'}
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
                <Chip 
                  size="sm" 
                  color={getGradeColor(exp.practicalTestGrade)}
                  variant="flat"
                >
                  {exp.practicalTestGrade.toFixed(1)}
                </Chip>
              </TableCell>
              <TableCell className="text-center">
                <Chip 
                  size="sm" 
                  color={getGradeColor(exp.theoreticalTestGrade)}
                  variant="flat"
                >
                  {exp.theoreticalTestGrade.toFixed(1)}
                </Chip>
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
                  {formatTime(exp.totalTrainingTime)}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ExperimentsHistoryTable;

