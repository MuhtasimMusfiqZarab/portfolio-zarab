
import DatePicker from "react-datepicker";
import { useState, useEffect } from 'react';
import { Controller, useForm } from "react-hook-form";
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
      title: initialData.title ?? '',
      company: initialData.company ?? '',
      companyWebsite: initialData.companyWebsite ?? '',
      location: initialData.location ?? '',
      jobTitle: initialData.jobTitle ?? '',
      description: initialData.description ?? '',
      startDate: initialData.startDate ? new Date(initialData.startDate) : null,
      endDate: initialData.endDate ? new Date(initialData.endDate) : null
    }
  });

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
        <label htmlFor="title">Title</label>
        <input
          {...register('title')}
          type="text"
          className="form-control"
          id="title"/>
      </div>

      <div className="form-group">
        <label htmlFor="city">Company</label>
        <input
          {...register('company')}
          type="text"
          className="form-control"
          id="company"/>
      </div>

      <div className="form-group">
        <label htmlFor="city">Company Website</label>
        <input
          {...register('companyWebsite')}
          type="text"
          className="form-control"
          id="companyWebsite"/>
      </div>

      <div className="form-group">
        <label htmlFor="street">Location</label>
        <input
          {...register('location')}
          type="text"
          className="form-control"
          id="location"/>
      </div>

      <div className="form-group">
        <label htmlFor="street">Job Title</label>
        <input
          {...register('jobTitle')}
          type="text"
          className="form-control"
          id="jobTitle"/>
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          {...register('description')}
          rows={5}
          className="form-control"
          id="description">
        </textarea>
      </div>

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
      <button
        type="submit"
        className="btn btn-primary">Create
      </button>
    </form>
  )
}

export default PortfolioForm;
