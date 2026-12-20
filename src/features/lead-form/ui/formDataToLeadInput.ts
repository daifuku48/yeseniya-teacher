const readText = (data: FormData, key: string): string => {
  const value = data.get(key);
  return typeof value === 'string' ? value : '';
};

/** Преобразует FormData в сырой объект для валидации (без проверок — их делает домен). */
export const formDataToLeadInput = (data: FormData): Record<string, unknown> => ({
  name: readText(data, 'name'),
  phone: readText(data, 'phone'),
  telegram: readText(data, 'telegram'),
  course: readText(data, 'course'),
  comment: readText(data, 'comment'),
  consent: data.get('consent') === 'on',
});
