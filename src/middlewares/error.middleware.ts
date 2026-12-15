import { Request, Response, NextFunction } from 'express';
import { AppError } from './validParams.js';
import { createLogger } from '../utils/logger.js';
import { DatabaseError } from 'pg';

const log = createLogger('error_middleware');

export const errorHandler = (err: unknown, req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ success: false, message: err.message });
  }

  log.error({err,method: req.method,url: req.originalUrl},'Unhandled application error');

  if (err instanceof DatabaseError) {
    if (err.code === "23505") {
      return res.status(409).json({
        message: "Email already exists",
      });
    }
  }

  res.status(500).json({ success: false, message: 'Lỗi máy chủ' });
};
