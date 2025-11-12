import { v4 as uuidv4, validate as validateUuid, version as uuidVersion } from "uuid";

export class UUID {
  private _value: string;

  constructor(value?: string) {
    if (value) {
      if (!UUID.isValid(value)) throw new Error(`UUID inválido: ${value}`);
      this._value = value;
    } else {
      this._value = uuidv4();
    }
  }

  get value(): string {
    return this._value;
  }

  static isValid(id: string): boolean {
    return validateUuid(id) && uuidVersion(id) === 4;
  }
}
