import type { ApiError } from '@brz-cup/contracts'

const errorMessages = {
  INVALID_REQUEST: 'La solicitud contiene parámetros no admitidos.',
  NOT_FOUND: 'La ruta solicitada no existe.',
  CONFIGURATION_ERROR: 'El servicio no está disponible.',
  INTERNAL_ERROR: 'El servicio no pudo completar la solicitud.',
} satisfies Record<ApiError['error']['code'], string>

export function apiError(code: ApiError['error']['code']): ApiError {
  return { ok: false, error: { code, message: errorMessages[code] } }
}
