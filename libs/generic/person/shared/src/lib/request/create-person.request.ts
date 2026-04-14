import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreatePersonSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.email(),
});

export class CreatePersonRequest extends createZodDto(CreatePersonSchema) {}
