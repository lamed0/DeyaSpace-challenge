import { Transform } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
} from 'class-validator';

export const CATEGORIES = ['Entrée', 'Plat', 'Dessert'];

// Removes spaces around a string, so a title made of spaces counts as empty.
const trimmed = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

// Trims every item and drops empty ones.
const cleanList = ({ value }: { value: unknown }) =>
  Array.isArray(value)
    ? value.map((item) => String(item).trim()).filter((item) => item !== '')
    : value;

export class CreateRecetteDto {
  @Transform(trimmed)
  @IsString()
  @IsNotEmpty({ message: 'Le titre est obligatoire.' })
  titre: string;

  @IsIn(CATEGORIES, { message: 'La catégorie doit être Entrée, Plat ou Dessert.' })
  categorie: string;

  @IsInt({ message: 'Le temps doit être un nombre entier de minutes.' })
  @Min(1, { message: 'Le temps doit être supérieur à 0.' })
  temps_minutes: number;

  @IsInt({ message: 'Les portions doivent être un nombre entier.' })
  @Min(1, { message: 'Les portions doivent être supérieures à 0.' })
  portions: number;

  @Transform(cleanList)
  @IsArray()
  @ArrayNotEmpty({ message: 'Ajoutez au moins un ingrédient.' })
  ingredients: string[];

  @Transform(cleanList)
  @IsArray()
  @ArrayNotEmpty({ message: 'Ajoutez au moins une étape.' })
  etapes: string[];
}
