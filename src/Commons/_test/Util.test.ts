import { checkNull, checkPayloadProperties, checkType } from "../Util"

describe('a Util test', () => {
  describe('check null test', () => {
    it('should return false if null', () => {
      // @ts-expect-error
      expect(checkNull(null)).toBe(false)

    })
    it('sould return true if !null', () => {
      expect(checkNull('hello')).toBe(true)
    })
  })

  describe('check type test', () => {
    it('should return false if not string', () => {
      // @ts-expect-error
      expect(checkType(1)).toBe(false)
    })
    it('should return true if string', () => {
      expect(checkType("test")).toBe(true)
    })
  })

  describe('check payload properties test', () => {
    it('should throw error if function return false', () => {

      const fn = (_: string) => {
        return false
      }
      const dummy = {
        username: "Halo"
      }

      expect(() => checkPayloadProperties(fn, dummy, 'TEST_ERROR')).toThrow('TEST_ERROR')
    })
    it('should return void if function return true', () => {
      const fn = (_: string) => {
        return true
      }

      const dummy = {
        dummy: 'dummy'
      }

      expect(() => checkPayloadProperties(fn, dummy, 'TEST_ERROR')).not.toThrow()
    })
  })

})

