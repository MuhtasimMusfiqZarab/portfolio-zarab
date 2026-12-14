
import DatePicker from "react-datepicker";
import { useState, useEffect } from 'react';
import { Controller, useForm, useWatch } from "react-hook-form";
import type { PortfolioFormValues, Portfolio } from '@/types/app';
import type { SubmitHandler } from 'react-hook-form';

interface PortfolioFormProps {
  onSubmit: SubmitHandler<PortfolioFormValues>;
  initialData?: Partial<Portfolio>;
}

const PortfolioForm = ({onSubmit, initialData = {}}: PortfolioFormProps) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const { register, handleSubmit, setValue, control } = useForm<PortfolioFormValues>({
    defaultValues: {
      kind: initialData.kind ?? 'experience',
      title: initialData.title ?? '',
      company: initialData.company ?? '',
      companyWebsite: initialData.companyWebsite ?? '',
      location: initialData.location ?? '',
      description: initialData.description ?? '',
      startDate: initialData.startDate ? new Date(initialData.startDate) : null,
      endDate: initialData.endDate ? new Date(initialData.endDate) : null,
      techStack: initialData.techStack ?? '',
      githubUrl: initialData.githubUrl ?? '',
      demoUrl: initialData.demoUrl ?? '',
      projectStatus: initialData.projectStatus ?? 'in-progress'
    }
  });
  const kind = useWatch({control, name: 'kind'});

  useEffect(() => {
    const { startDate, endDate } = initialData;
    if (startDate) {
      const date = new Date(startDate);
      setStartDate(date);
      setValue('startDate', date);
    }
    if (endDate) {
      const date = new Date(endDate);
      setEndDate(date);
      setValue('endDate', date);
    }
  }, [initialData])

  const handleDateChange = (dateType: 'startDate' | 'endDate', setDate: (date: Date | null) => void) => (date: Date | null) => {
    setValue(dateType, date);
    setDate(date);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <label htmlFor="kind">Entry type</label>
        <select {...register('kind')} className="form-control" id="kind">
          <option value="experience">Work experience</option>
          <option value="project">Personal project</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="title">{kind === 'experience' ? 'Job title' : 'Project name'}</label>
        <input
          {...register('title')}
          type="text"
          required
          className="form-control"
          id="title"/>
      </div>

      {kind === 'experience' && (
        <>
          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              {...register('company')}
              type="text"
              className="form-control"
              id="company"/>
          </div>

          <div className="form-group">
            <label htmlFor="companyWebsite">Company Website</label>
            <input
              {...register('companyWebsite')}
              type="text"
              className="form-control"
              id="companyWebsite"/>
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              {...register('location')}
              type="text"
              className="form-control"
              id="location"/>
          </div>
          <div className="form-group">
            <label htmlFor="techStack">Tech Stack (comma separated)</label>
            <input {...register('techStack')} type="text" className="form-control" id="techStack"/>
          </div>
        </>
      )}

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          {...register('description')}
          rows={5}
          className="form-control"
          id="description">
        </textarea>
      </div>

      {kind === 'experience' && (
        <>
          <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <div>
              <Controller
                control={control}
                name="startDate"
                render={({field}) => (
                  <DatePicker
                    showYearDropdown
                    selected={startDate}
                    onChange={(date: Date | null) => {
                      handleDateChange('startDate', setStartDate)(date);
                      field.onChange(date);
                    }}
                  />
                )}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <div>
              <Controller
                control={control}
                name="endDate"
                render={({field}) => (
                  <DatePicker
                    disabled={!endDate}
                    showYearDropdown
                    selected={endDate}
                    onChange={(date: Date | null) => {
                      handleDateChange('endDate', setEndDate)(date);
                      field.onChange(date);
                    }}
                  />
                )}
              />
            </div>
          </div>
          <div className="form-group">
            { endDate &&
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => handleDateChange('endDate', setEndDate)(null)}>
                No End Date
              </button>
            }
            { !endDate &&
              <button
                type="button"
                className="btn btn-success"
                onClick={
                  () => handleDateChange('endDate', setEndDate)(new Date(new Date().setHours(0,0,0,0)))}>
                Set End Date
              </button>
            }
          </div>
        </>
      )}

      {kind === 'project' && (
        <>
          <div className="form-group">
            <label htmlFor="projectStatus">Project status</label>
            <select {...register('projectStatus')} className="form-control" id="projectStatus">
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
              <option value="paused">Paused</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="techStack">Technologies (comma separated)</label>
            <input {...register('techStack')} type="text" className="form-control" id="techStack"/>
          </div>
          <div className="form-group">
            <label htmlFor="githubUrl">GitHub repository URL</label>
            <input {...register('githubUrl')} type="url" className="form-control" id="githubUrl"/>
          </div>
          <div className="form-group">
            <label htmlFor="demoUrl">Live demo URL</label>
            <input {...register('demoUrl')} type="url" className="form-control" id="demoUrl"/>
          </div>
        </>
      )}
      <button
        type="submit"
        className="btn btn-primary">{initialData._id ? 'Update' : 'Create'}
      </button>
    </form>
  )
}

export default PortfolioForm;
