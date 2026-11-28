import { expect } from 'chai'
import slice from '../../src/slice.js'

describe('slice.js - Unit tests', () => {

  describe('Normal cases', () => {

    it('should return the selected part of an array', () => {
      expect(slice([1, 2, 3, 4], 1, 3)).to.deep.equal([2, 3])
      expect(slice(['a', 'b', 'c', 'd'], 0, 2)).to.deep.equal(['a', 'b'])
    })

    it('should use the default start value of 0', () => {
      expect(slice([1, 2, 3, 4], undefined, 2)).to.deep.equal([1, 2])
    })

    it('should use the default end value of array length', () => {
      expect(slice([1, 2, 3, 4], 2)).to.deep.equal([3, 4])
    })

    it('should return the entire array when no arguments are given except array', () => {
      expect(slice([1, 2, 3])).to.deep.equal([1, 2, 3])
    })

    it('should preserve the order of elements', () => {
      expect(slice([5, 2, 9, 1], 0, 3)).to.deep.equal([5, 2, 9])
    })

    it('should support arrays containing different data types', () => {
      expect(slice([1, 'hello', true, null], 0, 4))
        .to.deep.equal([1, 'hello', true, null])
    })

    it('should preserve object references', () => {
      const first = { name: 'Butter' }
      const second = { name: 'Milk' }

      const result = slice([first, second], 0, 2)

      expect(result[0]).to.equal(first)
      expect(result[1]).to.equal(second)
    })

  })

  describe('Equivalence classes', () => {

    it('should return an empty array for null', () => {
      expect(slice(null)).to.deep.equal([])
    })

    it('should return an empty array for undefined', () => {
      expect(slice(undefined)).to.deep.equal([])
    })

    it('should return an empty array for an empty array', () => {
      expect(slice([])).to.deep.equal([])
    })

    it('should handle negative start indexes', () => {
      expect(slice([1, 2, 3, 4, 5], -2))
        .to.deep.equal([4, 5])

      expect(slice([1, 2, 3, 4, 5], -3, -1))
        .to.deep.equal([3, 4])
    })

    it('should handle negative end indexes', () => {
      expect(slice([1, 2, 3, 4, 5], 0, -2))
        .to.deep.equal([1, 2, 3])
    })

    it('should handle nested arrays', () => {
      const input = [[1, 2], [3, 4], [5, 6]]

      expect(slice(input, 1, 3))
        .to.deep.equal([[3, 4], [5, 6]])
    })

  })

  describe('Boundary values', () => {

    it('should return an empty array when start and end are equal', () => {
      expect(slice([1, 2, 3], 1, 1)).to.deep.equal([])
    })

    it('should return an empty array when start is greater than end', () => {
      expect(slice([1, 2, 3], 2, 1)).to.deep.equal([])
    })

    it('should handle start index zero', () => {
      expect(slice([1, 2, 3], 0, 2)).to.deep.equal([1, 2])
    })

    it('should handle end index equal to array length', () => {
      expect(slice([1, 2, 3], 0, 3)).to.deep.equal([1, 2, 3])
    })

    it('should handle start index equal to array length', () => {
      expect(slice([1, 2, 3], 3)).to.deep.equal([])
    })

    it('should handle indexes greater than array length', () => {
      expect(slice([1, 2, 3], 10)).to.deep.equal([])
      expect(slice([1, 2, 3], 0, 10)).to.deep.equal([1, 2, 3])
    })

    it('should handle negative indexes exceeding array length', () => {
      expect(slice([1, 2, 3], -10)).to.deep.equal([1, 2, 3])
      expect(slice([1, 2, 3], 0, -10)).to.deep.equal([])
    })

    it('should return a new array instead of modifying the original', () => {
      const input = [1, 2, 3]
      const result = slice(input, 0, 2)

      expect(result).to.not.equal(input)
      expect(input).to.deep.equal([1, 2, 3])
    })

  })

  describe('Error handling', () => {

    it('should handle an object without a length property', () => {
      expect(slice({})).to.deep.equal([])
    })

    it('should handle a string as array like input', () => {
      expect(slice('hello', 1, 3)).to.deep.equal(['e', 'l'])
    })

  })

})
