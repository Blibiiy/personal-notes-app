import Joi from 'joi';

export const noteSchema = Joi.object({
  id: Joi.string().required(),
  title: Joi.string().allow('').required(),
  body: Joi.string().allow('').required(),
  archived: Joi.boolean().required(),
  createdAt: Joi.string().isoDate().required(),
});

export const noteInputSchema = Joi.object({
  title: Joi.string().max(100).allow('').required(),
  body: Joi.string().min(1).required().messages({
    'string.min': 'Body tidak boleh kosong',
    'any.required': 'Body wajib diisi',
  }),
});