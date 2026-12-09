import { Test, TestingModule } from '@nestjs/testing';
import { Request } from 'express';
import { AppController } from './app.controller';
import { Product } from './entities/product';
import { ProductService } from './products/service/product/product.service';

describe('AppController', () => {
  let appController: AppController;
  let productService: jest.Mocked<Pick<ProductService, 'getAll'>>;
  const request = {} as Request;
  const originalIsLoggedIn = global.isLoggedIn;

  beforeEach(async () => {
    productService = { getAll: jest.fn() };

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [{ provide: ProductService, useValue: productService }],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  afterEach(() => {
    global.isLoggedIn = originalIsLoggedIn;
  });

  describe.each(['true', 'false'])('when isLoggedIn is %s', (isLoggedIn) => {
    beforeEach(() => {
      global.isLoggedIn = isLoggedIn;
    });

    it('returns products and login status for the home page', async () => {
      const products: Product[] = [
        {
          id: 1,
          productname: 'Test product',
          price: 100,
          image: 'product.jpg',
          createdAt: new Date('2024-01-01'),
        },
      ];
      productService.getAll.mockResolvedValue(products);

      await expect(appController.renderPage(request)).resolves.toEqual({
        products,
        isLoggedIn,
      });
      expect(productService.getAll).toHaveBeenCalledTimes(1);
    });

    it('returns login status for the add-product page', () => {
      expect(appController.renderAddProductPage(request)).toEqual({ isLoggedIn });
    });

    it('returns the message and login status for the sign-up page', () => {
      const message = 'User is already registered';

      expect(appController.renderSignUpPage(request, message)).toEqual({
        isLoggedIn,
        message,
      });
    });
  });
});
