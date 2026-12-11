import { useForm } from 'react-hook-form';
import { CATEGORIES, PRIORITIES, formatDate } from '../utils/helpers.js';

const INPUT_BASE =
  'w-full rounded-xl border-[1.5px] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4';

function inputClass(hasError) {
  if (hasError) {
    return `${INPUT_BASE} border-red-600 bg-red-50 focus:ring-red-600/10`;
  }
  return `${INPUT_BASE} border-slate-200 bg-slate-50 focus:border-indigo-600 focus:ring-indigo-600/10`;
}

const LABEL_CLASS = 'mb-1.5 text-sm font-semibold text-slate-700';
const GROUP_CLASS = 'mb-4 flex flex-col';

function ErrorText({ message }) {
  return <p className="mt-1.5 text-xs font-medium text-red-600">⚠ {message}</p>;
}

function TicketForm({ onAddTicket }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      category: '',
      orderNumber: '',
      priority: '',
      description: '',
    },

    shouldUnregister: true,
  });

  const selectedCategory = watch('category');
  const descriptionValue = watch('description') || '';

  const isPaymentIssue = selectedCategory === 'Ödeme Sorunu';

  function onSubmit(data) {
    const newTicket = {
      id: Date.now().toString(),
      title: data.title.trim(),
      category: data.category,

      orderNumber: data.orderNumber ? data.orderNumber.trim().toUpperCase() : '',
      priority: data.priority,
      description: data.description.trim(),
      status: 'Açık',
      createdAt: formatDate(new Date()),
    };

    onAddTicket(newTicket);
    reset();
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 lg:sticky lg:top-5">
      <h2 className="mb-5 border-b border-slate-200 pb-3.5 text-lg font-bold text-slate-900">
        Yeni Destek Talebi
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={GROUP_CLASS}>
          <label htmlFor="title" className={LABEL_CLASS}>
            Talep Başlığı *
          </label>
          <input
            id="title"
            type="text"
            placeholder="Sorununuzu kısaca özetleyin... (min. 5 karakter)"
            className={inputClass(errors.title)}
            {...register('title', {
              required: 'Talep başlığı zorunludur',
              minLength: { value: 5, message: 'Talep başlığı en az 5 karakter olmalıdır' },
              maxLength: { value: 80, message: 'Talep başlığı en fazla 80 karakter olabilir' },

              validate: (value) => value.trim().length >= 5 || 'Talep başlığı en az 5 karakter olmalıdır',
            })}
          />
          {errors.title && <ErrorText message={errors.title.message} />}
        </div>
        <div className={GROUP_CLASS}>
          <label htmlFor="category" className={LABEL_CLASS}>
            Kategori *
          </label>
          <select
            id="category"
            className={`${inputClass(errors.category)} cursor-pointer`}
            {...register('category', { required: 'Lütfen bir kategori seçin' })}
          >
            <option value="">Kategori seçiniz</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && <ErrorText message={errors.category.message} />}
        </div>
        {isPaymentIssue && (
          <div className={`${GROUP_CLASS} animate-slide-down rounded-xl border-[1.5px] border-dashed border-indigo-300 bg-indigo-50 p-3.5`}>
            <label htmlFor="orderNumber" className={LABEL_CLASS}>
              Sipariş Numarası *
            </label>
            <input
              id="orderNumber"
              type="text"
              placeholder="Örn: SIP-1024"
              className={inputClass(errors.orderNumber)}
              {...register('orderNumber', {
                required: 'Ödeme sorunlarında sipariş numarası zorunludur',
                minLength: { value: 6, message: 'Sipariş numarası en az 6 karakter olmalıdır' },

                pattern: {
                  value: /^SIP-\d+$/i,
                  message: 'Sipariş numarası SIP- ile başlamalı ve rakamlarla devam etmelidir (örn. SIP-1024)',
                },
              })}
            />
            {errors.orderNumber && <ErrorText message={errors.orderNumber.message} />}
          </div>
        )}

        <div className={GROUP_CLASS}>
          <label htmlFor="priority" className={LABEL_CLASS}>
            Öncelik Seviyesi *
          </label>
          <select
            id="priority"
            className={`${inputClass(errors.priority)} cursor-pointer`}
            {...register('priority', { required: 'Lütfen bir öncelik seviyesi seçin' })}
          >
            <option value="">Öncelik seçiniz</option>
            {PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
          {errors.priority && <ErrorText message={errors.priority.message} />}
        </div>
        <div className={GROUP_CLASS}>
          <label htmlFor="description" className={LABEL_CLASS}>
            Açıklama *
          </label>
          <textarea
            id="description"
            rows="4"
            placeholder="Yaşadığınız sorunu detaylıca açıklayınız... (min. 15 karakter)"
            className={`${inputClass(errors.description)} min-h-24 resize-y`}
            {...register('description', {
              required: 'Açıklama zorunludur',
              minLength: { value: 15, message: 'Açıklama en az 15 karakter olmalıdır' },
              maxLength: { value: 200, message: 'Açıklama en fazla 200 karakter olabilir' },
              validate: (value) => value.trim().length >= 15 || 'Açıklama en az 15 karakter olmalıdır',
            })}
          />
          <div className="flex items-start justify-between gap-2">
            {errors.description ? <ErrorText message={errors.description.message} /> : <span />}
            <span
              className={`mt-1.5 text-xs whitespace-nowrap ${
                descriptionValue.length > 200 ? 'font-bold text-red-600' : 'text-slate-500'
              }`}
            >
              {descriptionValue.length} / 200
            </span>
          </div>
        </div>
        <button
          type="submit"
          className="mt-1 w-full cursor-pointer rounded-xl bg-linear-to-br from-indigo-500 to-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-600/30 transition hover:shadow-xl hover:shadow-indigo-600/40 active:scale-[0.97]"
        >
          Talep Oluştur →
        </button>
      </form>
    </section>
  );
}

export default TicketForm;
