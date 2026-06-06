import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Historial extends Document {
  @Prop({ required: true })
  evento: string;

  @Prop({ type: Object, required: true })
  datos_procesados: any;
}

export const HistorialSchema = SchemaFactory.createForClass(Historial);