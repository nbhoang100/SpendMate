import type { Entry } from '../catalogue-types';
import type { enCategories } from '../en-categories';

export const esCategories: { readonly [Key in keyof typeof enCategories]: Entry } = {
  'categories.edit.colour': 'Color',
  'categories.edit.locked': 'Incluido en SpendMate Max',
  'categories.pack.free': 'Gratis · {count}',
  'categories.pack.max': 'MAX',
  'categories.pack.essentials': 'Lo básico',
  'categories.pack.street': 'Comida callejera y bebidas',
  'categories.pack.move': 'En movimiento',
  'categories.pack.home': 'Casa y facturas',
  'categories.pack.shop': 'Compras y estilo',
  'categories.pack.body': 'Cuerpo y mente',
  'categories.pack.out': 'Salir',
  'categories.pack.people': 'Gente y mascotas',
  'categories.pack.money': 'Dinero, regalos y Tết',
  'categories.other': 'Otros',
};
